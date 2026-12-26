"use client";
import Link from "next/link";
import {useCMS} from "./CMSProvider";
import { Dashboard,Analytics } from "./Dashboard";
import {ContentList,ContentEditor} from "./Content";
import Media from "./Media";
import {Categories,Menus,Users} from "./Management";
import {SEO,Settings,Notifications} from "./Settings";
import {Empty,Skeleton} from "./UI";
export default function ScreenRouter({segments=[]}){const {ready}=useCMS();if(!ready)return <Skeleton/>;const [section,id]=segments;switch(section){case undefined:return <Dashboard/>;case "pages":case "articles":return id?<ContentEditor key={section+id} kind={section} id={id}/>:<ContentList key={section} kind={section}/>;case "categories":return <Categories/>;case "media":return <Media key={id||"media"} autoUpload={id==="upload"}/>;case "menus":return <Menus/>;case "users":return <Users/>;case "seo":return <SEO/>;case "analytics":return <Analytics/>;case "notifications":return <Notifications/>;case "settings":return <Settings/>;default:return <Empty title="Page not found" description="This workspace route does not exist." action={<Link className="button button-primary" href="/">Go to dashboard</Link>}/>;}}
