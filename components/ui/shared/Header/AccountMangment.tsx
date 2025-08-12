import { auth } from "@/auth";
import AccountNavItem from "../Navigation/AccountNavItem";

const AccountMangment = async () => {
  const session = await auth();

  if (!session) return null;

  return <AccountNavItem session={session} />;
};

export default AccountMangment;
