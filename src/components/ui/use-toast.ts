import { toast as sonnerToast } from "sonner";

export function toast(options: {
  title?: string;
  description?: string;
  duration?: number;
}) {
  sonnerToast.message(options.title || "", {
    description: options.description,
    duration: options.duration ?? 3000,
  });
}
