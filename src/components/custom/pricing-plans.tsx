'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SubscriptionPlan } from '@/lib/supabase';

interface PricingPlansProps {
  plans: SubscriptionPlan[];
}

export function PricingPlans({ plans }: PricingPlansProps) {
  return (
    <div className="bg-black py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Escolha seu Plano
          </h2>
          <p className="text-lg sm:text-xl text-gray-400">
            Todos os planos incluem <span className="text-[#E50914] font-bold">30 dias grátis</span> para novos usuários
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative rounded-lg p-6 sm:p-8 transition-all duration-300 hover:scale-105 ${
                index === 1
                  ? 'bg-gradient-to-br from-[#E50914] to-[#B20710] shadow-2xl shadow-red-500/50 border-2 border-[#E50914]'
                  : 'bg-gray-900 border border-gray-800'
              }`}
            >
              {index === 1 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold">
                  MAIS POPULAR
                </div>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                    R$ {plan.price.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="text-gray-400">/mês</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">Após período de teste</p>
              </div>

              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-200">{feature}</span>
                  </div>
                ))}
                <div className="flex items-start gap-3 pt-2 border-t border-gray-700">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-200">
                    <span className="font-bold">{plan.max_screens}</span> {plan.max_screens === 1 ? 'tela' : 'telas'} simultâneas
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-200">
                    Qualidade <span className="font-bold">{plan.quality}</span>
                  </span>
                </div>
              </div>

              <Button
                className={`w-full py-5 sm:py-6 text-base sm:text-lg font-bold rounded transition-all duration-300 ${
                  index === 1
                    ? 'bg-white hover:bg-gray-200 text-black'
                    : 'bg-[#E50914] hover:bg-[#B20710] text-white'
                }`}
              >
                Começar Teste Grátis
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8 sm:mt-12">
          Cancele quando quiser. Sem taxas de cancelamento.
        </p>
      </div>
    </div>
  );
}
