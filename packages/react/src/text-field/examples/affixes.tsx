"use client";

import { MailIcon } from "@lynstack/gom-react/icons/mail";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** What may stand beside the text: an icon, a prefix and a suffix. None is part of the value. */
function TextFieldAffixes(): ReactNode {
  const [email, setEmail] = useState("");
  const [site, setSite] = useState("example.com/shop");
  const [shop, setShop] = useState("lam");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        icon={<MailIcon />}
        label="Email"
        onValueChange={setEmail}
        placeholder="sam@example.com"
        type="email"
        value={email}
      />
      <TextField
        label="Website"
        onValueChange={setSite}
        prefix="https://"
        value={site}
      />
      <TextField
        label="Shop address"
        onValueChange={setShop}
        suffix=".example.com"
        value={shop}
      />
    </div>
  );
}

export { TextFieldAffixes };
