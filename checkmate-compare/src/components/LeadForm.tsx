"use client";

import { useState } from "react";
import { Send, CheckCircle2, Shield, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send the lead to your backend
    console.log("Lead submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto p-8 text-center">
        <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Thank You for Your Inquiry!
        </h3>
        <p className="text-gray-600 mb-4">
          A screening specialist will contact you within 24 hours to discuss your
          needs and provide personalized recommendations.
        </p>
        <Button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              serviceType: "",
              message: "",
            });
          }}
          variant="outline"
        >
          Submit Another Inquiry
        </Button>
      </Card>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      {/* Benefits */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Need Help Choosing the Right Service?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Get a free consultation from our screening experts. We&apos;ll help you
          find the perfect solution for your background check, people search, or
          tenant screening needs.
        </p>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Expert Guidance</h3>
              <p className="text-sm text-gray-600">
                Connect with licensed investigators and screening professionals
                who understand your specific requirements.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <Shield className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Compliance Support</h3>
              <p className="text-sm text-gray-600">
                Get advice on FCRA compliance for employment and housing decisions
                to protect your organization.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <Clock className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Fast Response</h3>
              <p className="text-sm text-gray-600">
                Receive a personalized consultation within 24 hours from a
                qualified screening specialist.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <Card className="p-6 lg:p-8 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
              Full Name *
            </label>
            <Input
              id="name"
              type="text"
              required
              placeholder="John Smith"
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
              className="h-12"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email Address *
              </label>
              <Input
                id="email"
                type="email"
                required
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                className="h-12"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                Phone Number *
              </label>
              <Input
                id="phone"
                type="tel"
                required
                placeholder="(555) 123-4567"
                value={formData.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12"
              />
            </div>
          </div>

          <div>
            <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-1.5">
              What type of service do you need? *
            </label>
            <Select
              value={formData.serviceType}
              onValueChange={(value: string) => setFormData({ ...formData, serviceType: value })}
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select a service type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employment-screening">Employment Background Check</SelectItem>
                <SelectItem value="tenant-screening">Tenant Screening</SelectItem>
                <SelectItem value="people-search">People Search / Skip Tracing</SelectItem>
                <SelectItem value="personal-check">Personal Background Check</SelectItem>
                <SelectItem value="investigation">Private Investigation</SelectItem>
                <SelectItem value="other">Other / Not Sure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
              Tell us about your needs
            </label>
            <Textarea
              id="message"
              rows={4}
              placeholder="Describe what you're looking for, how many checks you need, timeline, etc."
              value={formData.message}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
          >
            <Send className="h-4 w-4 mr-2" />
            Get Free Consultation
          </Button>

          <p className="text-xs text-gray-500 text-center">
            By submitting this form, you agree to be contacted by a screening
            specialist. Your information is secure and will not be shared with
            third parties.
          </p>
        </form>
      </Card>
    </div>
  );
}
