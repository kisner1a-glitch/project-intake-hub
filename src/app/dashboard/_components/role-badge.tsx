const ROLE_BADGE_STYLES: Record<string, string> = {
  admin:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-400",
  user: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

export function RoleBadge({ role }: { role: string }) {
  const styles = ROLE_BADGE_STYLES[role] ?? ROLE_BADGE_STYLES.user;

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles}`}
    >
      {role}
    </span>
  );
}
