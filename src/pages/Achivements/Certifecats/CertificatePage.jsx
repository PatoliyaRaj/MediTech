
import InsideLayout from "../../../shared/insideLayout/index";
import MyTabsPage from '../../tabs/index';
import AchievementSummary from '../Achivmentsum/AchievementSummary';
const CertificatePage = () => {
  return (
    <InsideLayout className="p-0 m-0">
      <AchievementSummary/>
      <MyTabsPage/>
    </InsideLayout>
  );
};

export default CertificatePage;


