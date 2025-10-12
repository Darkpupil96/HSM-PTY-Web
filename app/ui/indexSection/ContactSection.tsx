"use client";

/**
 * ContactSection - 联系我们区域（手机 & 平板上图下信息）
 * - 手机/平板：图片在上
 * - 桌面：左右排列，等高布局
 */
import ShipPic from "../../../public/Ship.png";

export default function ContactSection() {
  return (
    <section className="w-full bg-gray-50 py-12 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8">
      <div
        className="
          max-w-6xl mx-auto
          grid grid-cols-1 lg:grid-cols-2
          gap-8
          items-stretch
        "
      >
        {/* 图片区（小屏在上） */}
        <div
          className="
            order-1 lg:order-2
            rounded-2xl overflow-hidden
            bg-cover bg-center bg-no-repeat
            w-full
            aspect-[16/10] sm:aspect-[16/9]
            lg:aspect-auto lg:h-auto
            flex-1
          "
          style={{ backgroundImage: `url(${ShipPic.src})` }}
          aria-label="Logistics ship photo"
          role="img"
        />

        {/* 联系方式区（原表单位置） */}
        <div className="order-2 lg:order-1 bg-white rounded-2xl shadow p-6 sm:p-8 flex flex-col justify-center">
          <h2 className="text-lg sm:text-xl font-semibold mb-2">Contact Us</h2>
          <p className="text-gray-500 text-sm mb-6">
            Get in touch with our team for inquiries or partnership opportunities.
          </p>

          <div className="space-y-4 sm:space-y-5 text-gray-700 text-base">
            <div>
              <p className="font-semibold text-gray-900">Company Name</p>
              <p>HSM AUS PTY LTD</p>
            </div>

            <div>
              <p className="font-semibold text-gray-900">Email</p>
              <a
                href="mailto:yumin56.ab@gmail.com"
                className="text-blue-600 hover:underline"
              >
                yumin56.ab@gmail.com
              </a>
            </div>

            <div>
              <p className="font-semibold text-gray-900">Working Hours</p>
              <p>11:00 AM – 8:00 PM (AEST)</p>
            </div>

            <div className="pt-4 border-t text-sm text-gray-500">
              <p>
                For detailed business inquiries, please send an email and our
                representative will respond within 1–2 business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
