import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Banner from "./Banner"
import Feedback from "./Feedback"
import BLockFeatureOne from "./BLockFeatureOne"
import Property from "./Property"
import FancyBanner from "@/components/common/FancyBanner"
import { getPublishedProperties } from "@/lib/publishedProperties.server"

export default async function HomeOne() {
  const published = await getPublishedProperties()
  // Only send fields required for the home cards and filters.
  const inventory = published.map(({id, title, address, location, property_type, operation_type,
    easybroker_id, sqft, bedrooms, bathrooms, tag, tag_bg, listing_status, price, price_text, currency, cover_image}) =>
    ({id, title, address, location, property_type, operation_type, easybroker_id, sqft, bedrooms,
      bathrooms, tag, tag_bg, listing_status, price, price_text, currency, cover_image}))
  return (
    <>
      <HeaderOne />
      <main className="zevi-home">
        <Banner />
        <Property inventory={inventory} />
        <BLockFeatureOne />
        <Feedback />
        <FancyBanner style={false} />
      </main>
      <FooterOne style={false} />
    </>
  )
}
