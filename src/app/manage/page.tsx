import { PageWithMenu } from "@/src/app/_layouts";
import { findGetCourtOverCurrentCourt } from "@/src/app/_lib/db/getCourt";
import { authOptions } from "@/src/app/_lib/next-auth/authOptions";
import { ManageCourtList } from "@/src/app/manage/_components/ManageCourtList";
import { getServerSession } from "next-auth";

export const dynamic = "force-dynamic";

const ManageCourtPage = async () => {
  const getCourtList = await findGetCourtOverCurrentCourt();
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
      <ManageCourtList data={getCourtList} />
    </PageWithMenu>
  );
};

export default ManageCourtPage;
