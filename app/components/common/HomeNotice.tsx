const HomeNotice = ({ onClose }: { onClose: () => void }) => (
  <div role="region" aria-label="Important notice" className="bg-[#101010] py-3 text-white lg:py-2">
    <div className="container relative">
      <div className="pmargin0 pr-8 text-left text-[10px] leading-[1.5] sm:text-[12px] lg:pr-0 lg:text-center">
        <p>To all of our clients, please note that we have had a technical issue with our info inbox and our 24-hour WhatsApp phone system.</p>
        <p className="mt-1 lg:mt-0">We therefore apologies to any clients, or potential clients, that wrote to us in 2026 and who did not receive a response.</p>
        <p className="mt-1 lg:mt-0">
          Please note that our <a className="font-semibold underline underline-offset-2" href="mailto:info@microlightsgroup.ae">company email</a> and <a className="font-semibold underline underline-offset-2" href="https://wa.me/971561713002">24-hour company WhatsApp</a> is now fully up and running, and please do not hesitate to contact us for all your lighting needs.
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notice"
        className="absolute right-[15px] -top-1 flex h-8 w-8 items-center justify-end text-2xl leading-none text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
      >
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  </div>
);

export default HomeNotice;
