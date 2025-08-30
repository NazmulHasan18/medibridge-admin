"use client";
import { Carousel } from "antd";
import { Content, Footer } from "antd/es/layout/layout";

const contentStyle: React.CSSProperties = {
   height: "160px",
   color: "#000",
   lineHeight: "160px",
   textAlign: "center",
   background: "#364d79",
};

export default function Home() {
   return (
      <>
         <Content className="content">
            <div
               style={{
                  padding: 24,
                  minHeight: 380,
               }}
            >
               <Carousel autoplay>
                  <div>
                     <h3 style={contentStyle}>1</h3>
                  </div>
                  <div>
                     <h3 style={contentStyle}>2</h3>
                  </div>
                  <div>
                     <h3 style={contentStyle}>3</h3>
                  </div>
                  <div>
                     <h3 style={contentStyle}>4</h3>
                  </div>
               </Carousel>
            </div>
         </Content>
         <Footer style={{ textAlign: "center" }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
         </Footer>
         <style jsx global>{`
            .content {
               padding: 0 48px;
            }
            @media (max-width: 768px) {
               .content {
                  padding: 0 10px;
               }
            }
         `}</style>
      </>
   );
}
