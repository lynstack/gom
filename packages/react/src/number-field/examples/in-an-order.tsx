"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { NumberField } from "@lynstack/gom-react/number-field";
import { useState } from "react";

/** The amount of the order at first. */
const AMOUNT = 1_500_000;

/** In a form, the field submits its number as a program writes it, whatever the language: 1500000. */
function NumberFieldInAnOrder(): ReactNode {
  const [amount, setAmount] = useState<number | undefined>(AMOUNT);
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form className="grid w-full max-w-80 gap-4" onSubmit={send}>
      <NumberField
        invalidText={() => "Enter a whole amount, such as 1.500.000."}
        label="Amount"
        locale="vi-VN"
        min={0}
        name="amount"
        onValueChange={setAmount}
        required
        step={1000}
        suffix="₫"
        value={amount}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Send
      </Button>
      <output className="text-sm text-muted-foreground">{sent}</output>
    </form>
  );
}

export { NumberFieldInAnOrder };
