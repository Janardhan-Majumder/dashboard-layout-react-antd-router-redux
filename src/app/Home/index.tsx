import PageHeader from "../../components/ui/PageHeader";
import StatusCart from "../../components/ui/StatusCart";

const Home = () => {
  const statusData = [
    {
      category: "Total Patients",
      total: 2650,
      imageUrl: "/statics/status/patients.svg",
    },
    {
      category: "Total Doctor",
      total: 2650,
      imageUrl: "/statics/status/doctors.svg",
    },
    {
      category: "Total Nurse",
      total: 2650,
      imageUrl: "/statics/status/nurses.svg",
    },
    {
      category: "Total Pharmacy",
      total: 2650,
      imageUrl: "/statics/status/pharmacy.svg",
    },
  ];
  return (
    <div className="space-y-4">
      <PageHeader title="Dashboard" />
      <div className="grid grid-cols-12">
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">
          {statusData.map((item) => (
            <StatusCart key={item.category} data={item} />
          ))}
        </div>
        <div className="col-span-12 lg:col-span-5"></div>
      </div>
    </div>
  );
};

export default Home;
