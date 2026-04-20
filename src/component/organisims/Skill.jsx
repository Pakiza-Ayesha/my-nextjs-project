import React from 'react'
import SkilBox from '../moleculus/SkilBox'

function Skill() {
  return (
    <div>
        <div className="">
            <h2 className='title-text text-white flex text-center uppercase px-[454px] py-[50px]  gap-[9px] tracking-[25px] mb-[40px] text-[48px] font-bold' >MY
                <span>SKILLS</span>
            </h2>
        </div>
        <div className="flex flex-wrap overflow-hidden gap-5 w-[93%] mx-[80px] ">
            <SkilBox src={"/images/wordpress.png"} number={"Wordpress Development"} lable={"We create fully responsive, secure, and high-performing WordPress websites. Custom designs, SEO-ready structure, and optimized performance help businesses establish a strong online presence and grow effectively."}/>
            <SkilBox src = {"/images/shopify.svg"} number={"Shopify Development"} lable={"Build scalable, high-converting Shopify stores with custom features, smooth UX, and integrated payment solutions. Optimized for search engines, ensuring your eCommerce business attracts more customers."}/>
            <SkilBox src={"/images/webflow-icon.svg"} number={"Webflow Development"} lable={"We create fully responsive, secure, and high-performing Webflow websites. Custom designs, SEO-ready structure, and optimized performance help businesses establish a strong online presence and grow effectively"}/>
            <SkilBox src={"/images/javascript.png"} number={"JavaScript Development"} lable={"Mastering vanilla JavaScript and ES6+ features. Building interactive, dynamic web applications with modern JavaScript patterns, async programming, and DOM manipulation."}/>
            <SkilBox src={"/images/react.png"} number={"React Development"} lable={"Building scalable, component-based React applications with hooks, context API, and modern React patterns. Creating fast, interactive user interfaces with optimal performance and state management."}/>
            <SkilBox src={"/images/next.png"} number={"Next.js Development"} lable={"Developing full-stack Next.js applications with server-side rendering, static site generation, and API routes. Building SEO-optimized, high-performance web applications with the React framework."}/>
            <SkilBox src={"/images/node.png"} number={"Node.js Development"} lable={"Creating robust backend services and APIs with Node.js. Building scalable server-side applications, RESTful APIs, and real-time applications with Express and modern Node.js ecosystem."}/>
            <SkilBox src={"/images/vue.png"} number={"Vue.js Development"} lable={"Developing reactive, component-based Vue.js applications with Composition API and Vuex. Creating intuitive user interfaces with Vue's progressive framework and excellent developer experience."}/>
        </div>
    </div>
  )
}

export default Skill