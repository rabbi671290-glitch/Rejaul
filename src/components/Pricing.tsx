import React from 'react';
import { Check, Zap, Star, Shield, Crown } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    description: "Perfect for casual viewers",
    features: [
      "Access to all Hindi dubs",
      "3 AI Art generations / day",
      "Standard video quality",
      "Community access"
    ],
    buttonText: "Current Plan",
    highlight: false
  },
  {
    name: "Pro",
    price: "₹199",
    period: "/month",
    description: "For the ultimate Otaku",
    features: [
      "Ad-free experience",
      "Unlimited AI Art generations",
      "4K Ultra HD streaming",
      "Early access to new dubs",
      "Exclusive Profile Badge",
      "Priority AI Guide support"
    ],
    buttonText: "Upgrade to Pro",
    highlight: true
  }
];

export default function Pricing() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight">
          CHOOSE YOUR <span className="text-anime-primary">PLAN</span>
        </h2>
        <p className="text-white/50 max-w-xl mx-auto">
          Support the Indian anime community and unlock exclusive features with AnimeHindi Pro.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={cn(
              "relative p-8 rounded-[32px] border transition-all duration-500",
              plan.highlight 
                ? "bg-anime-primary/10 border-anime-primary/50 shadow-2xl shadow-anime-primary/10" 
                : "bg-white/5 border-white/10"
            )}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-anime-primary rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg">
                <Crown className="w-3 h-3" />
                Most Popular
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-display font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-black">{plan.price}</span>
                  {plan.period && <span className="text-white/40 text-sm">{plan.period}</span>}
                </div>
                <p className="text-white/50 text-sm mt-2">{plan.description}</p>
              </div>

              <div className="space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm">
                    <div className={cn(
                      "mt-1 p-0.5 rounded-full",
                      plan.highlight ? "bg-anime-primary text-white" : "bg-white/10 text-white/40"
                    )}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-display font-bold transition-all",
                plan.highlight
                  ? "bg-anime-primary text-white hover:bg-anime-primary/80 shadow-lg shadow-anime-primary/20"
                  : "bg-white/10 text-white hover:bg-white/20"
              )}>
                {plan.buttonText}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-xs text-white/30 flex items-center justify-center gap-2">
          <Shield className="w-3 h-3" />
          Secure payment via Razorpay or UPI. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
