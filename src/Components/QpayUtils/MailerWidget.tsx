import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  isAddress,
  type Address,
  type EIP1193Provider,
} from "viem";

import {
  getReceivedMessages,
  getSentMessages,
  sendMailerMessage,
  waitForMailerTransaction,
  approveMailer,
  getMailerAllowance,
  getMailerPaymentInfo,
} from "../../lib/aevum/Mailer";

import "../../Styles/MailerWidget.css";

interface MailerWidgetProps {
  address: Address;
  provider: EIP1193Provider | null;
}

type MailMessage = Awaited<
  ReturnType<typeof getReceivedMessages>
>[number];

interface Conversation {
  address: Address;
  messages: MailMessage[];
  latestMessage: MailMessage;
}

const POLLING_INTERVAL = 15_000;

const shortenAddress = (value: string) =>
  `${value.slice(0, 6)}...${value.slice(-4)}`;

const formatMessageDate = (timestamp: bigint | number) => {
  const date = new Date(Number(timestamp) * 1000);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getAvatarLetters = (address: string) =>
  address.slice(2, 4).toUpperCase();

export const MailerWidget: React.FC<MailerWidgetProps> = ({
  address,
  provider,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const [receivedMessages, setReceivedMessages] =
    useState<MailMessage[]>([]);

  const [sentMessages, setSentMessages] =
    useState<MailMessage[]>([]);

  const [selectedAddress, setSelectedAddress] =
    useState<Address | null>(null);

  const [recipientAddress, setRecipientAddress] =
    useState("");

  const [messageContent, setMessageContent] =
    useState("");

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [needsApproval, setNeedsApproval] = useState(false);
  const [approvalLoading, setApprovalLoading] = useState(false);

  const fetchInProgress = useRef(false);

  // CHECK MAILER ALLOWANCE
  const checkMailerAllowance = useCallback(async () => {
    try {
      const [allowance, paymentInfo] = await Promise.all([
        getMailerAllowance(address),
        getMailerPaymentInfo(),
      ]);

      setNeedsApproval(allowance < paymentInfo.totalCost);
    } catch (error) {
      console.error("Failed to check Mailer allowance:", error);
    }
  }, [address]);

  // LOAD MESSAGES
  const loadMessages = useCallback(async () => {
    if (fetchInProgress.current) return;

    fetchInProgress.current = true;
    setLoading(true);
    setError("");

    try {
      const [received, sent] = await Promise.all([
        getReceivedMessages(address),
        getSentMessages(address),
      ]);

      setReceivedMessages([...received]);
      setSentMessages([...sent]);
    } catch (err) {
      console.error("Mailer message fetch failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your messages.",
      );
    } finally {
      fetchInProgress.current = false;
      setLoading(false);
    }
  }, [address]);

  // FETCH IMMEDIATELY WHEN OPENED, THEN PERIODICALLY
  useEffect(() => {
    if (!isOpen) return;

    void loadMessages();
    void checkMailerAllowance();

    const interval = window.setInterval(() => {
      void loadMessages();
    }, POLLING_INTERVAL);

    return () => {
      window.clearInterval(interval);
    };
  }, [isOpen, loadMessages, checkMailerAllowance]);

  // COMBINE RECEIVED AND SENT MESSAGES INTO CONVERSATIONS
  const conversations = useMemo<Conversation[]>(() => {
    const allMessages = [
      ...receivedMessages,
      ...sentMessages,
    ];

    const grouped = new Map<string, MailMessage[]>();

    allMessages.forEach((message) => {
      const isReceived =
        message.recipient.toLowerCase() === address.toLowerCase();

      const otherAddress = isReceived
        ? message.sender
        : message.recipient;

      const key = otherAddress.toLowerCase();

      const existing = grouped.get(key) ?? [];

      existing.push(message);
      grouped.set(key, existing);
    });

    return Array.from(grouped.entries())
      .map(([key, messages]) => {
        const sortedMessages = [...messages].sort(
          (a, b) =>
            Number(a.timestamp) - Number(b.timestamp),
        );

        return {
          address:
            sortedMessages[0].sender.toLowerCase() === key
              ? sortedMessages[0].sender
              : sortedMessages[0].recipient,
          messages: sortedMessages,
          latestMessage:
            sortedMessages[sortedMessages.length - 1],
        };
      })
      .sort(
        (a, b) =>
          Number(b.latestMessage.timestamp) -
          Number(a.latestMessage.timestamp),
      );
  }, [receivedMessages, sentMessages, address]);

  // ACTIVE CONVERSATION MESSAGES
  const activeMessages = useMemo(() => {
    if (!selectedAddress) return [];

    return [
      ...receivedMessages,
      ...sentMessages,
    ]
      .filter((message) => {
        const sender = message.sender.toLowerCase();
        const recipient = message.recipient.toLowerCase();
        const selected = selectedAddress.toLowerCase();

        return sender === selected || recipient === selected;
      })
      .sort(
        (a, b) =>
          Number(a.timestamp) - Number(b.timestamp),
      );
  }, [
    receivedMessages,
    sentMessages,
    selectedAddress,
  ]);

  // SELECT CONVERSATION
  const handleSelectConversation = (otherAddress: Address) => {
    setSelectedAddress(otherAddress);
    setRecipientAddress(otherAddress);
    setMessageContent("");
    setError("");
    setSuccess("");
  };

  // NEW MESSAGE
  const handleNewMessage = () => {
    setSelectedAddress(null);
    setRecipientAddress("");
    setMessageContent("");
    setError("");
    setSuccess("");
  };

  // APPROVE MAILER
  const handleApproveMailer = async () => {
    if (!provider) {
      setError("Wallet provider is not available.");
      return;
    }

    try {
      setApprovalLoading(true);
      setError("");
      setSuccess("");

      const hash = await approveMailer(
        provider,
        address,
        10,
      );

      await waitForMailerTransaction(hash);

      await checkMailerAllowance();

      setSuccess("Mailer approval successful.");
    } catch (err) {
      console.error("Mailer approval failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Mailer approval failed.",
      );
    } finally {
      setApprovalLoading(false);
    }
  };

  // SEND MESSAGE
  const handleSendMessage = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const recipient = recipientAddress.trim();
    const content = messageContent.trim();

    setError("");
    setSuccess("");

    if (!provider) {
      setError("Wallet provider is not available.");
      return;
    }

    if (!isAddress(recipient)) {
      setError("Enter a valid recipient wallet address.");
      return;
    }

    if (recipient.toLowerCase() === address.toLowerCase()) {
      setError("You cannot send a message to yourself.");
      return;
    }

    if (!content) {
      setError("Write a message before sending.");
      return;
    }

    try {
      setSending(true);

      const transactionHash = await sendMailerMessage(
        provider,
        address,
        recipient as Address,
        content,
      );

      await waitForMailerTransaction(transactionHash);

      setSelectedAddress(recipient as Address);
      setRecipientAddress(recipient);
      setMessageContent("");

      setSuccess("Message sent successfully.");

      // REFRESH INBOX, SENT MESSAGES AND ALLOWANCE
      await Promise.all([
        loadMessages(),
        checkMailerAllowance(),
      ]);
    } catch (err) {
      console.error("Mailer send failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Message could not be sent.",
      );
    } finally {
      setSending(false);
    }
  };

  // CLOSE WIDGET
  const handleClose = () => {
    if (sending || approvalLoading) return;
    setIsOpen(false);
  };

  const isOwnMessage = (message: MailMessage) =>
    message.sender.toLowerCase() === address.toLowerCase();

  const totalMessages =
    receivedMessages.length + sentMessages.length;

  return (
    <>
      {/* FIXED FLOATING MESSAGE BUTTON */}
      <button
        type="button"
        className="mailer-floating-button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close messages" : "Open messages"}
        title="QPay Messages"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="mailer-floating-icon"
        >
          <path
            d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {totalMessages > 0 && (
          <span className="mailer-message-count">
            {totalMessages > 99 ? "99+" : totalMessages}
          </span>
        )}
      </button>

      {/* MESSAGING OVERLAY */}
      {isOpen && (
        <div
          className="mailer-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <section
            className="mailer-window"
            role="dialog"
            aria-modal="true"
            aria-label="QPay messages"
          >
            {/* HEADER */}
            <header className="mailer-header">
              <div>
                <span className="mailer-header-label">
                  QPAY COMMUNICATION
                </span>
                <h2>Messages</h2>
              </div>

              <div className="mailer-header-actions">
                <button
                  type="button"
                  className="mailer-refresh-button"
                  onClick={() => {
                    void loadMessages();
                    void checkMailerAllowance();
                  }}
                  disabled={loading || sending || approvalLoading}
                  title="Refresh messages"
                >
                  ↻
                </button>

                <button
                  type="button"
                  className="mailer-close-button"
                  onClick={handleClose}
                  disabled={sending || approvalLoading}
                  aria-label="Close messages"
                >
                  ×
                </button>
              </div>
            </header>

            {/* MAILER APPROVAL */}
            {needsApproval && (
              <div className="mailer-approval">
                <p>
                  Approve Mailer to spend CRDT from your QPay
                  account before sending messages.
                </p>

                <button
                  type="button"
                  disabled={approvalLoading || !provider}
                  onClick={handleApproveMailer}
                >
                  {approvalLoading
                    ? "Approving..."
                    : "Approve Mailer"}
                </button>
              </div>
            )}

            <div className="mailer-body">
              {/* CONVERSATION SIDEBAR */}
              <aside className="mailer-sidebar">
                <div className="mailer-sidebar-heading">
                  <span>CONVERSATIONS</span>

                  <button
                    type="button"
                    onClick={handleNewMessage}
                    title="Start a new conversation"
                  >
                    +
                  </button>
                </div>

                <div className="mailer-conversation-list">
                  {conversations.length === 0 && !loading && (
                    <div className="mailer-empty-conversations">
                      <span className="mailer-empty-icon">✉</span>
                      <strong>No conversations yet</strong>
                      <small>
                        Start a conversation with a registered QPay user.
                      </small>
                    </div>
                  )}

                  {conversations.map((conversation) => {
                    const otherAddress = conversation.address;

                    const active =
                      selectedAddress?.toLowerCase() ===
                      otherAddress.toLowerCase();

                    const latestMessage =
                      conversation.latestMessage;

                    return (
                      <button
                        type="button"
                        key={otherAddress}
                        className={`mailer-conversation ${
                          active ? "active" : ""
                        }`}
                        onClick={() =>
                          handleSelectConversation(otherAddress)
                        }
                      >
                        <span className="mailer-avatar">
                          {getAvatarLetters(otherAddress)}
                        </span>

                        <span className="mailer-conversation-info">
                          <strong>
                            {shortenAddress(otherAddress)}
                          </strong>

                          <small>
                            {isOwnMessage(latestMessage)
                              ? "You: "
                              : ""}
                            {latestMessage.content}
                          </small>
                        </span>

                        <span className="mailer-conversation-date">
                          {formatMessageDate(
                            latestMessage.timestamp,
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mailer-sidebar-footer">
                  Connected wallet
                  <strong>{shortenAddress(address)}</strong>
                </div>
              </aside>

              {/* ACTIVE CONVERSATION */}
              <div className="mailer-chat">
                {selectedAddress ? (
                  <>
                    <div className="mailer-chat-heading">
                      <span className="mailer-avatar">
                        {getAvatarLetters(selectedAddress)}
                      </span>

                      <div>
                        <strong>
                          {shortenAddress(selectedAddress)}
                        </strong>
                        <small>QPay wallet address</small>
                      </div>
                    </div>

                    <div className="mailer-chat-messages">
                      {activeMessages.length === 0 && (
                        <div className="mailer-chat-empty">
                          <span>✉</span>
                          <strong>Start your conversation</strong>
                          <small>
                            Send the first message to this wallet.
                          </small>
                        </div>
                      )}

                      {activeMessages.map((message, index) => {
                        const own = isOwnMessage(message);

                        return (
                          <div
                            key={`${message.sender}-${message.timestamp}-${index}`}
                            className={`mailer-message-row ${
                              own ? "own" : "received"
                            }`}
                          >
                            <div className="mailer-message-bubble">
                              <p>{message.content}</p>

                              <small>
                                {formatMessageDate(
                                  message.timestamp,
                                )}
                              </small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="mailer-welcome">
                    <div className="mailer-welcome-icon">✉</div>
                    <h3>Your QPay messages</h3>
                    <p>
                      Select a conversation or start a new one.
                    </p>
                    <button
                      type="button"
                      onClick={handleNewMessage}
                    >
                      New message
                    </button>
                  </div>
                )}

                {/* COMPOSE MESSAGE */}
                <form
                  className="mailer-compose"
                  onSubmit={handleSendMessage}
                >
                  <label htmlFor="mailer-recipient">
                    RECIPIENT WALLET ADDRESS
                  </label>

                  <input
                    id="mailer-recipient"
                    type="text"
                    value={recipientAddress}
                    onChange={(event) =>
                      setRecipientAddress(event.target.value)
                    }
                    placeholder="0x..."
                    disabled={sending}
                    autoComplete="off"
                  />

                  <div className="mailer-compose-bottom">
                    <textarea
                      value={messageContent}
                      onChange={(event) =>
                        setMessageContent(event.target.value)
                      }
                      placeholder="Write your message..."
                      rows={2}
                      disabled={sending}
                    />

                    <button
                      type="submit"
                      disabled={
                        sending ||
                        !provider ||
                        !recipientAddress.trim() ||
                        !messageContent.trim()
                      }
                    >
                      {sending ? "Sending..." : "Send"}
                      <span>➤</span>
                    </button>
                  </div>

                  {error && (
                    <p className="mailer-feedback error">
                      {error}
                    </p>
                  )}

                  {success && (
                    <p className="mailer-feedback success">
                      {success}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {loading && (
              <div className="mailer-loading-indicator">
                Synchronizing messages...
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
};
