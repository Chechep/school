export default function Footer() {
    return (
      <footer className="bg-green-800 text-white py-6 mt-10">
        <div className="container mx-auto text-center px-6">
          <p className="mb-2 font-medium">© {new Date().getFullYear()} Light Junior Academy</p>
          <p className="text-sm text-green-200">
            Nurturing Minds • Building Futures <br />
            IN GOD WE TRUST
          </p>
        </div>
      </footer>
    );
  }
  