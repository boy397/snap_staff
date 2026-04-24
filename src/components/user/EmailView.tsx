"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, ShieldCheck } from "lucide-react";

interface EmailViewProps {
  emailDomain: "com" | "in";
  setEmailDomain: (val: "com" | "in") => void;
}

const EmailView = ({ emailDomain, setEmailDomain }: EmailViewProps) => {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-8">
      {/* Header */}
      <div className="rounded-3xl bg-linear-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <Mail className="h-6 w-6" />
          <h1 className="text-3xl font-bold">Email & Webmail Access</h1>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-white/90">
          Access your official Technorapide email securely via our webmail
          portal.
        </p>
      </div>

      {/* Main Card */}
      <Card className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
        <div className="flex flex-col items-center space-y-8 text-center">
          {/* Icon */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
            <Mail className="h-10 w-10 text-indigo-600" />
          </div>

          {/* Title */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Launch Secure Webmail
            </h2>

            <p className="mt-2 max-w-lg text-sm text-gray-500">
              For security and privacy reasons, the webmail client opens in a
              separate secure window. Please choose your domain and continue.
            </p>
          </div>

          {/* Domain Selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">
              Select Domain
            </span>

            <Select
              value={emailDomain}
              onValueChange={(val) => setEmailDomain(val as "com" | "in")}>
              <SelectTrigger className="w-28 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="com">technorapide.com</SelectItem>
                <SelectItem value="in">technorapide.in</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Security Info */}
          <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-2 text-xs text-gray-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Secure external authentication
          </div>

          {/* CTA Button */}
          <Button
            onClick={() =>
              window.open(
                emailDomain === "com" ?
                  "https://mail.technorapide.com"
                : "https://mail.technorapide.in",
                "_blank",
              )
            }
            className="rounded-2xl bg-indigo-600 px-10 py-6 text-base font-semibold text-white shadow-md transition hover:bg-indigo-700 hover:shadow-lg">
            Open Webmail ({emailDomain === "com" ? ".com" : ".in"})
          </Button>
        </div>
      </Card>
    </div>
  );
};
export default EmailView;
