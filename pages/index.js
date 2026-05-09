import { Fragment, useEffect } from "react";
import Hero from "../components/home-page/hero";
import FeaturedPosts from "../components/home-page/featuredPosts";
import { getFeaturedPosts } from "../lib/posts-utils";
import Head from "next/head";

function HomePage(props) {
    const {posts} = props;
  return (
    <Fragment>
        <Head>
            <title>Tanya's Blog</title>
            <meta name="description" content="I write code"/>
        </Head>
        <Hero/>
        <FeaturedPosts posts={posts}/>
      </Fragment>
  );
}

export function getStaticProps() {
    const featuredPosts = getFeaturedPosts()
    return {
        props: {
            posts: featuredPosts
        },
    };
}

export default HomePage;