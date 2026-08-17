import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export type ActionModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Field keys to render: name/email are text inputs, message is a textarea, amount shows preset chips */
  fields?: ("name" | "email" | "message" | "amount")[];
  confirmLabel: string;
  successMessage: string;
  children?: ReactNode;
};

const amountPresets = [1000, 5000, 10000, 25000];

export function ActionModal({
  open,
  onOpenChange,
  title,
  description,
  fields = [],
  confirmLabel,
  successMessage,
  children,
}: ActionModalProps) {
  const [amount, setAmount] = useState<number | "">(5000);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <div className="space-y-4">
          {children}
          {fields.includes("name") && (
            <div className="space-y-1.5">
              <Label htmlFor="am-name">Full name</Label>
              <Input id="am-name" defaultValue="Kabir Sinha" />
            </div>
          )}
          {fields.includes("email") && (
            <div className="space-y-1.5">
              <Label htmlFor="am-email">Email</Label>
              <Input id="am-email" type="email" defaultValue="kabir.sinha@sunrise.edu" />
            </div>
          )}
          {fields.includes("amount") && (
            <div className="space-y-2">
              <Label htmlFor="am-amount">Amount (₹)</Label>
              <div className="flex flex-wrap gap-2">
                {amountPresets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                      amount === p
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:bg-accent"
                    }`}
                  >
                    ₹{p.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
              <Input
                id="am-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </div>
          )}
          {fields.includes("message") && (
            <div className="space-y-1.5">
              <Label htmlFor="am-message">Message</Label>
              <Textarea
                id="am-message"
                rows={4}
                placeholder="Share a short note about what you'd like help with..."
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="gold"
            onClick={() => {
              onOpenChange(false);
              toast.success(successMessage, { description: "This is a demo — no data is sent." });
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
