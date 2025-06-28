// import React from "react";
// import { Link } from "react-router-dom";
// import { ContentLayout } from "../../components/admin-panel/content-layout";
// import { Card, CardContent } from "../../components/ui/card";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "../../components/ui/breadcrumb";
// import Layout from "../../shared/layout";

// const InsideLayout = ({ children, contentLayout, breadcrumbPage }) => {
//   return (
//     <>

//       <Layout>
//         <ContentLayout title={"MEDI-TALKS"} >
//           <Breadcrumb>
//             <BreadcrumbList>
//               <BreadcrumbItem>
//                 <BreadcrumbLink asChild>
//                   <Link to="/dashboards">Dashboard</Link>
//                 </BreadcrumbLink>
//               </BreadcrumbItem>
//               <BreadcrumbSeparator />
//               <BreadcrumbItem>
//                 <BreadcrumbPage>{breadcrumbPage}</BreadcrumbPage>
//               </BreadcrumbItem>
//             </BreadcrumbList>
//           </Breadcrumb>

//           <Card className="rounded-lg border-none mt-6">
//             <CardContent className="p-6 ">{children}</CardContent>
//           </Card>
//         </ContentLayout>
//       </Layout>
//     </>
//   );
// };

// export default InsideLayout;


import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ContentLayout } from "../../components/admin-panel/content-layout";
import { Card, CardContent } from "../../components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";
import Layout from "../../shared/layout";

const InsideLayout = ({ children, contentLayout, breadcrumbPage , className}) => {
  const location = useLocation();
  
  const currentPath = location.pathname;
  
  const dashboardPath = "/dashboard";
  
  const getPageName = () => {
    if (breadcrumbPage) return breadcrumbPage;
    
    const pathSegments = currentPath.split('/').filter(Boolean);
    if (pathSegments.length > 0) {
      const lastSegment = pathSegments[pathSegments.length - 1];
      return lastSegment.charAt(0).toUpperCase() + 
             lastSegment.slice(1).replace(/[-_]/g, ' ');
    }
    return "Page";
  };

  return (
    <>
      <Layout>
        <ContentLayout title={"MEDI-TALKS"}>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={dashboardPath}>Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{getPageName()}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Card className="rounded-lg border-none mt-6">
            <CardContent className={`p-6 ${className}`} >{children}</CardContent>
          </Card>
        </ContentLayout>
      </Layout>
    </>
  );
};

export default InsideLayout;