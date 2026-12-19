import { toast } from "sonner";

export function useToast() {
  return {
    success: (message: string, description?: string) => {
      toast.success(message, { description });
    },
    error: (message: string, description?: string) => {
      toast.error(message, { description });
    },
    loading: (message: string, description?: string) => {
      toast.loading(message, { description });
    },
    info: (message: string, description?: string) => {
      toast.info(message, { description });
    },
  };
}
