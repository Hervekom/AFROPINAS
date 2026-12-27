import { Store, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { t, tLines } from '../../data/siteTexts';
import { getTodayIso, wantsDelivery, type Fulfilment } from '../../lib/booking';
import { tr } from '../../lib/i18n';

interface FulfilmentFieldsProps {
  value: Fulfilment;
  onChange: (value: Fulfilment) => void;
  /** Start of the field ids: `<idPrefix>-date` and `<idPrefix>-address`. */
  idPrefix: string;
  labelClass: string;
  inputClass: string;
  /** Choice of the branch, shown between the address and the date. */
  children: ReactNode;
}

/** Pickup or delivery, then the address if needed, the branch and the date. */
export function FulfilmentFields({ value, onChange, idPrefix, labelClass, inputClass, children }: FulfilmentFieldsProps) {
  const deliveryLabel = t('booking.delivery.label');
  const deliveryNote = t('booking.delivery.note');
  const areas = tLines('booking.delivery.areas');
  const delivery = wantsDelivery(value);

  return (
    <>
      {deliveryLabel ? (
        <fieldset>
          <legend className={labelClass}>{tr('Pickup or delivery?')}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { choice: false, label: tr('Pickup'), Icon: Store },
              { choice: true, label: deliveryLabel, Icon: Truck },
            ].map(({ choice, label, Icon }) => (
              <label
                key={String(choice)}
                className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-[4px] border px-3.5 py-2.5 text-sm font-semibold focus-within:ring-1 focus-within:ring-[#D4AA56] ${
                  delivery === choice
                    ? 'border-[#D4AA56] bg-[#14100B] text-[#FFFFFF]'
                    : 'border-[#FAF6EE]/15 text-[#D0C8BC] hover:border-[#D4AA56]/45'
                }`}
              >
                <input
                  type="radio"
                  name={`${idPrefix}-fulfilment`}
                  checked={delivery === choice}
                  onChange={() => onChange({ ...value, delivery: choice })}
                  className="sr-only"
                />
                <Icon className="h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                {label}
              </label>
            ))}
          </div>
          {delivery && deliveryNote ? (
            <p className="mt-3 text-xs leading-relaxed text-[#D0C8BC]">{deliveryNote}</p>
          ) : null}
          {delivery && areas.length ? (
            <p className="mt-2 text-xs leading-relaxed text-[#D0C8BC]">
              <span className="text-[#E8C97E]">{tr('Areas covered:')}</span> {areas.join(' · ')}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      {delivery ? (
        <div>
          <label htmlFor={`${idPrefix}-address`} className={labelClass}>
            {tr('Delivery Address')}
          </label>
          <textarea
            id={`${idPrefix}-address`}
            rows={2}
            maxLength={400}
            autoComplete="street-address"
            value={value.address}
            onChange={(event) => onChange({ ...value, address: event.target.value })}
            placeholder={tr('House / unit no., street, barangay, city')}
            className={`${inputClass} resize-none`}
          />
        </div>
      ) : null}

      {children}

      <div>
        <label htmlFor={`${idPrefix}-date`} className={labelClass}>
          {tr(delivery ? 'Delivery Date' : 'Pickup Date')}
        </label>
        <input
          id={`${idPrefix}-date`}
          type="date"
          min={getTodayIso()}
          value={value.date}
          onChange={(event) => onChange({ ...value, date: event.target.value })}
          className={`${inputClass} min-h-12 tabular-nums`}
        />
      </div>
    </>
  );
}
