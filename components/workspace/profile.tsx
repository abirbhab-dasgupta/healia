"use client";
import { useRouter } from "next/navigation";
import { type Workspace } from "@/lib/workspace/integrity";
import {
  button,
  call,
  card,
  input,
  label,
  Message,
  sub,
  title,
  useAction,
} from "./ui";

export function ProfileForm({ data }: { data: Workspace }) {
  const action = useAction(),
    router = useRouter();
  const first = !data.profile;
  return (
    <>
      <h1 className={title}>
        {first ? "Make this space yours." : "Profile & preferences"}
      </h1>
      <p className={sub}>
        Your language choice applies to explanations. Your original hospital
        papers keep their original wording.
      </p>
      <form
        className={card + " mt-7 grid max-w-xl gap-5"}
        onSubmit={(e) => {
          e.preventDefault();
          const values = Object.fromEntries(new FormData(e.currentTarget));
          void action.run(async () => {
            await call("profile", values);
            router.replace("/dashboard");
          });
        }}
      >
        <label className={label}>
          Your name
          <input
            name="name"
            className={input}
            defaultValue={data.profile?.name || data.userName}
            maxLength={100}
            required
            autoComplete="name"
          />
        </label>
        <label className={label}>
          Explanation language
          <select
            className={input}
            name="language"
            defaultValue={data.profile?.language || "English"}
          >
            <option>English</option>
            <option value="Bengali">বাংলা · Bengali</option>
            <option value="Hindi">हिन्दी · Hindi</option>
          </select>
        </label>
        <label className={label}>
          Clinic contact <span className="font-normal">(optional)</span>
          <input
            name="contact"
            className={input}
            defaultValue={data.profile?.contact}
            placeholder="Clinic name or phone number"
            maxLength={200}
          />
        </label>
        <Message text={action.error} />
        <button className={button} disabled={action.busy}>
          {action.busy
            ? "Saving…"
            : first
              ? "Open my workspace"
              : "Save preferences"}
        </button>
      </form>
    </>
  );
}
