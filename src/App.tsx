import CoffeeForm from "./components/CoffeeForm";
import Hero from "./components/Hero";
import History from "./components/History";
import Layout from "./components/Layout";
import Stats from "./components/Stats";
import { useAuth } from "./context/AuthContext";


function App() {

  const { globalUser, globalData, isLoading } = useAuth();
  const isAuthenticated = globalUser ? true: false;
  const isData = globalData && !!Object.keys(globalData || {}).length

  const authenticatedContent = (
    <>
      <Stats /> 
      <History />
    </>
  )

  return (
    <Layout>
      <Hero></Hero>
      <CoffeeForm isAuthenticated={isAuthenticated}></CoffeeForm>
      {(isLoading && isAuthenticated) && (<p className="text-2xl mx-8 my-4">Loading data...</p>)}
      {(isAuthenticated && isData) && (authenticatedContent)}
    </Layout>
  )
}

export default App
