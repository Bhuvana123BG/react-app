export default function MobileLayout({ children }) {
    return (
      <div className="min-h-screen bg-[#F7F8F9] flex justify-center">
        <div className="w-[375px] min-h-screen bg-[#F7F8F9] border-x border-gray-200">
          {children}
        </div>
      </div>
    );
  }