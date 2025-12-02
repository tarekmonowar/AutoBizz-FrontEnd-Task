import AutoBizzDashboard from "./(components)/AutoBizzDashboard";
import TotalSalesChart from "./(components)/TotalSalesChart";

export default function Home() {
  return (
    <main>
      <section className="h-full">
        <AutoBizzDashboard />
        <TotalSalesChart />
      </section>
    </main>
  );
}
