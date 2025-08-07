import Introduction from "../Achivements/Certifecats/introduction";
import CertificateSection from "../Achivements/Certifecats/CertificateSection";
import QandA from "../Achivements/Certifecats/QandA";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui2/Tabs";

function DemoTabs() {
  return (
    <div className="w-full  bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg">

      <Tabs defaultTab={0}>
        {({ active, setActive }) => (
          <>
            <TabsList className="px-4 py-2 ">
              <TabsTrigger index={0} active={active} setActive={setActive} label="Certificate"/> 
              <TabsTrigger index={1} active={active} setActive={setActive} label="Events" />
              <TabsTrigger index={2} active={active} setActive={setActive} label="Contact" />
            </TabsList>

            <TabsContent index={0} active={active}>
                <Introduction />
                <CertificateSection />
                <QandA />
            </TabsContent>

            <TabsContent index={1} active={active}>
             <p>this is the events pages </p>
            </TabsContent>

            <TabsContent index={2} active={active}>
              <p>You're viewing the <strong>Contact</strong> tab. Reach out to us anytime.</p>
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}

export default DemoTabs;
