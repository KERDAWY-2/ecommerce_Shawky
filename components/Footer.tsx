import { APP_NAME } from "@/lib/constants";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="flex-center p-5">
        {year}
        <p className="ml-1">{APP_NAME}, All Rights Reserved</p>{" "}
      </div>
    </footer>
  );
}

export default Footer;
