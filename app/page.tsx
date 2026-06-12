import LandingPage from './pages/landingpage'
import FeatureSection from './pages/featuressection'
import TrustedSection from './pages/trustedsection'
import Footer from './pages/footersection'
import SocialProofSection from './pages/socialplatformsection'
import BillingLifecycleSection from './pages/billinglifecycle'
 
export default function Home() {
  return (
   <>
   <LandingPage/>
   <FeatureSection/>
   <TrustedSection/>

   <BillingLifecycleSection/>
   <SocialProofSection/>
    
   <Footer/>
   </>
  );
}
