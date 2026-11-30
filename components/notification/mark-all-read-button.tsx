"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { errorMessage } from "@/lib/utils/errors";

export function MarkAllReadButton() {
  const { toast } = useToast();
  const markAllRead = useMutation(api.notifications.markAllRead);
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await markAllRead();
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleClick} loading={loading} leftIcon={<CheckCheck size={15} aria-hidden />}>
      Mark all read
    </Button>
  );
}
