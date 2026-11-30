import { PageWithMenu } from "@/src/app/_layouts";
import { findCardAll } from "@/src/app/_lib/db/card";
import { authOptions } from "@/src/app/_lib/next-auth/authOptions";
import { CardList } from "@/src/app/card/_components/CardList";
import { getServerSession } from "next-auth";

export const dynamic = "force-dynamic";

export default async function CardPage() {
  const card = await findCardAll();
  const session = await getServerSession(authOptions);
  if (session && !session.user.admin_flg) {
    return (
      <div>
        <p>見ちゃダメよ</p>
      </div>
    );
  }
  return (
    <PageWithMenu>
      <CardList data={card} />
    </PageWithMenu>
  );
}
