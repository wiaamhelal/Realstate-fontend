import { useEffect, useState } from "react";
import styled from "styled-components";
import api from "../utils/request";

import StatsCards from "../componets/admin/StatsCards";
import RecentProperties from "../componets/admin/RecentProperties";

const DashboardHeader = styled.div`
  margin-bottom: 28px;

  h1 {
    color: #173c32;
    font-size: 28px;
    margin: 0 0 8px;
    font-weight: 700;
  }

  p {
    color: #858b86;
    font-size: 14px;
    margin: 0;
  }

  @media (max-width: 600px) {
    h1 {
      font-size: 23px;
    }
  }
`;

const ErrorMessage = styled.div`
  padding: 14px 18px;
  margin-bottom: 20px;
  border-radius: 8px;
  background: #fff0ee;
  color: #b54738;
  font-size: 13px;
`;

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);

  const [statsLoading, setStatsLoading] = useState(true);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

  const [statsError, setStatsError] = useState("");
  const [propertiesError, setPropertiesError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      const [statsResult, propertiesResult] = await Promise.allSettled([
        api.get("/admin/dashboard"),
        api.get("/admin/properties", {
          params: {
            page: 1,
            limit: 5,
          },
        }),
      ]);

      if (!isMounted) return;

      // Dashboard statistics
      if (statsResult.status === "fulfilled") {
        setStats(statsResult.value.data.data);
        setStatsError("");
      } else {
        setStatsError("Unable to load dashboard statistics. Please try again.");
      }

      // Recent properties
      if (propertiesResult.status === "fulfilled") {
        setProperties(propertiesResult.value.data.data.properties || []);
        setPropertiesError("");
      } else {
        setPropertiesError(
          "Unable to load recent properties. Please try again."
        );
      }

      setStatsLoading(false);
      setPropertiesLoading(false);
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <DashboardHeader>
        <h1>Dashboard</h1>
        <p>Welcome back. Here's what's happening with your platform.</p>
      </DashboardHeader>

      {statsError && <ErrorMessage>{statsError}</ErrorMessage>}

      <StatsCards stats={stats} loading={statsLoading} />

      <RecentProperties
        properties={properties}
        loading={propertiesLoading}
        error={propertiesError}
      />
    </>
  );
};

export default AdminDashboard;
