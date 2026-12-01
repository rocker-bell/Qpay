
export const formatWalletError = (
  error: unknown,
  fallbackMessage: string
): string => {
  const walletError = error as {
    code?: number;
    shortMessage?: string;
    message?: string;
    cause?: {
      code?: number;
      message?: string;
    };
  };

  const code = walletError?.code ?? walletError?.cause?.code;

  if (code === 4001) {
    return "Transaction rejected in MetaMask.";
  }

  if (code === -32002) {
    return "A wallet request is already pending. Check MetaMask.";
  }

  return (
    walletError?.shortMessage ||
    walletError?.message ||
    walletError?.cause?.message ||
    fallbackMessage
  );
};
