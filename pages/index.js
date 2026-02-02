import Feed from "@/components/Feed";
import Header from "@/components/Header";
import Login from "@/components/Login";
import Sidebar from "@/components/Sidebar";
import Widgets from "@/components/Widgets";
import { db } from "@/firebase";
import { getSession } from "next-auth/react";
import Head from "next/head";
export default function Home({ session, posts }) {
  if (!session) return <Login />;
  return (
    <div className="h-screen bg-gray-100 overflow-hidden">
      <Head>
        <title>Facebook</title>
        <link rel="icon" href="https://links.papareact.com/5me" />
      </Head>
      <Header />
      <main className="flex">
        <Sidebar />
        <Feed posts={posts} />
        <Widgets />
      </main>
    </div>
  );
}

export async function getServerSideProps(context) {
  // Get the user
  const session = await getSession(context);
  const posts = await db.collection("posts").orderBy("timestamp", "desc").get(); // this is not realtime(just get)
  const docs = posts.docs.map((post) => ({
    id: post.id,
    ...post.data(),
    timestamp: null, // hack to fetch without time so that no issues are caused
  }));
  return {
    props: {
      session,
      posts: docs,
    },
  };
}
