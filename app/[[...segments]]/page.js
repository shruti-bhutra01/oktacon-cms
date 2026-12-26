import ScreenRouter from "../../components/ScreenRouter";

export default async function Page({params}) {
  const {segments = []} = await params;
  return <ScreenRouter segments={segments}/>;
}
