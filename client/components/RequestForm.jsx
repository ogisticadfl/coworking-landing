import { useState, useRef } from "react";
import { api } from "../lib/api.js";
import { headers } from "next/headers.js";

export default function RequestForm({plans}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const send = useRef(false);

  async function handleSubmit(e) {
    e.preventDefault;

    if (send.current) {
      return;
    }
    setError("");

    if (!name.trim()) {
      setError("Вкажіть імʼя");
      return;
    }
    send.current = true
    setLoading = true

    try {
      
      await api('/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body:{
          name: name.trim(),
          phone,
          plan_id
        }
      } )

    } catch (error) {
      
    }


  }

  return <></>;
}
