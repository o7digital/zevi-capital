import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Banner from "./Banner"
import Feedback from "./Feedback"
import BLockFeatureOne from "./BLockFeatureOne"
import Property from "./Property"
import FancyBanner from "@/components/common/FancyBanner"

export default function HomeOne() {
  return (
    <>
      <HeaderOne />
      <main className="zevi-home">
        <Banner />
        <Property />
        <BLockFeatureOne />
        <Feedback />
        <FancyBanner style={false} />
      </main>
      <FooterOne style={false} />
    </>
  )
}
