import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import {
  FiHome,
  FiCheckCircle,
  FiClock,
  FiEye,
  FiArrowUpRight,
  FiPlus,
  FiMapPin,
  FiRefreshCw,
  FiStar,
  FiExternalLink,
  FiAlertCircle,
} from "react-icons/fi";
import api from "../utils/request";

// ===============================
// HELPERS
// ===============================

const initialStats = {
  totalProperties: 0,
  approvedProperties: 0,
  pendingProperties: 0,
  featuredProperties: 0,
  totalViews: 0,
};

const getResponseData = (response) =>
  response?.data?.data || response?.data || {};

const formatPrice = (price, currency = "AED") =>
  `${currency} ${Number(price || 0).toLocaleString("en-US")}`;

const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// ===============================
// STYLES
// ===============================

const Container = styled.div`
  width: 100%;
  color: #173c32;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 28px;

  h2 {
    margin: 0 0 7px;
    font-size: 26px;
  }

  p {
    margin: 0;
    color: #888;
    font-size: 14px;
  }

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const ActionButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 15px;
  border: 1px solid ${({ $primary }) => ($primary ? "#173c32" : "#e5e5e5")};
  border-radius: 8px;
  background: ${({ $primary }) => ($primary ? "#173c32" : "white")};
  color: ${({ $primary }) => ($primary ? "white" : "#173c32")};
  text-decoration: none;
  font-size: 13px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: ${({ $primary }) => ($primary ? "#245447" : "#f7f8f6")};
  }
`;

const RefreshButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  background: white;
  color: #173c32;
  cursor: pointer;
  font-size: 13px;
  font-family: inherit;

  &:hover {
    background: #f7f8f6;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  svg {
    animation: ${({ $loading }) =>
      $loading ? "spin 1s linear infinite" : "none"};
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 30px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
  padding: 19px 15px;
  border: 1px solid #eee;
  border-radius: 12px;
  background: white;

  .icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border-radius: 10px;
    background: #f3f5f1;
    color: #b89564;
    font-size: 20px;
  }

  span {
    display: block;
    margin-bottom: 7px;
    color: #888;
    font-size: 11px;
    line-height: 1.4;
  }

  strong {
    color: #173c32;
    font-size: 23px;
    overflow-wrap: anywhere;
  }
`;

const Section = styled.section`
  margin-bottom: 28px;
  padding: 23px;
  border: 1px solid #eee;
  border-radius: 12px;
  background: white;

  @media (max-width: 500px) {
    padding: 18px 14px;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;

  h3 {
    margin: 0;
    color: #173c32;
    font-size: 17px;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #b89564;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
`;

const PropertyList = styled.div`
  display: flex;
  flex-direction: column;
`;

const PropertyItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 17px 0;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-wrap: wrap;
  }
`;

const PropertyImage = styled.img`
  width: 105px;
  height: 82px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #f0f0f0;
  object-fit: cover;

  @media (max-width: 480px) {
    width: 85px;
    height: 75px;
  }
`;

const PropertyPlaceholder = styled.div`
  display: grid;
  place-items: center;
  width: 105px;
  height: 82px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #f0f2ef;
  color: #9aa49b;
  font-size: 25px;
`;

const PropertyInfo = styled.div`
  flex: 1;
  min-width: 150px;

  h4 {
    overflow: hidden;
    margin: 0 0 7px;
    color: #173c32;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  p {
    display: flex;
    align-items: center;
    gap: 5px;
    margin: 0 0 8px;
    color: #999;
    font-size: 12px;
  }

  strong {
    color: #b89564;
    font-size: 14px;
  }
`;

const PropertyMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 9px;

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-direction: row;
    flex-wrap: wrap;
    width: 100%;
  }
`;

const Status = styled.span`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  background: ${({ $approved }) => ($approved ? "#e8f4ec" : "#fff4e5")};
  color: ${({ $approved }) => ($approved ? "#27834b" : "#b87925")};
  font-size: 11px;
  font-weight: 600;
`;

const FeaturedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 9px;
  border-radius: 20px;
  background: #f8f2e7;
  color: #a47b3f;
  font-size: 11px;
  font-weight: 600;
`;

const Views = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #888;
  font-size: 12px;
`;

const DetailsLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #173c32;
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: #b89564;
  }
`;

const Message = styled.div`
  padding: 35px 15px;
  text-align: center;
  color: #999;
  font-size: 14px;

  svg {
    margin-bottom: 10px;
    font-size: 28px;
  }

  p {
    margin: 8px 0 18px;
  }
`;

const ErrorMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 20px;
  padding: 14px 16px;
  border-radius: 8px;
  background: #fff0ef;
  color: #bd4942;
  font-size: 13px;

  @media (max-width: 500px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const RetryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border: 1px solid #e5c4c1;
  border-radius: 6px;
  background: white;
  color: #bd4942;
  font-size: 12px;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;

  &:hover {
    background: #fff8f7;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.div`
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 10px;
  background: white;

  h4 {
    margin: 0 0 17px;
    color: #173c32;
    font-size: 14px;
  }
`;

const ProgressTrack = styled.div`
  height: 8px;
  overflow: hidden;
  border-radius: 10px;
  background: #edf0ec;

  div {
    width: ${({ $percentage }) => `${$percentage}%`};
    height: 100%;
    border-radius: inherit;
    background: #b89564;
    transition: width 0.3s;
  }
`;

const ProgressInfo = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  color: #888;
  font-size: 12px;

  strong {
    color: #173c32;
  }
`;

const EmptyError = styled.div`
  max-width: 450px;
  margin: 60px auto;
  padding: 35px 25px;
  border: 1px solid #eee;
  border-radius: 12px;
  background: white;
  text-align: center;

  svg {
    color: #bd4942;
    font-size: 30px;
    margin-bottom: 12px;
  }

  h3 {
    color: #173c32;
    font-size: 17px;
    margin: 0 0 10px;
  }

  p {
    color: #888;
    font-size: 13px;
    line-height: 1.6;
    margin-bottom: 20px;
  }
`;

const LoadingMessage = styled.div`
  padding: 60px 15px;
  text-align: center;
  color: #888;
  font-size: 14px;
`;

// ===============================
// COMPONENT
// ===============================

const AgentDashboard = () => {
  const [stats, setStats] = useState(initialStats);
  const [recentProperties, setRecentProperties] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);

  // Fetch dashboard data
  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/agent/dashboard");
      const data = getResponseData(response);

      const dashboardStats = data.stats || {};

      setStats({
        ...initialStats,
        ...dashboardStats,
      });

      setRecentProperties(
        data.recentProperties || dashboardStats.recentProperties || []
      );

      setHasLoaded(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your dashboard. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Statistics
  const totalProperties = Number(stats.totalProperties) || 0;
  const approvedProperties = Number(stats.approvedProperties) || 0;
  const pendingProperties = Number(stats.pendingProperties) || 0;
  const featuredProperties = Number(stats.featuredProperties) || 0;
  const totalViews = Number(stats.totalViews) || 0;

  const approvalPercentage =
    totalProperties > 0
      ? Math.min(100, Math.round((approvedProperties / totalProperties) * 100))
      : 0;

  // Initial loading
  if (loading && !hasLoaded) {
    return (
      <Container>
        <LoadingMessage>Loading your dashboard...</LoadingMessage>
      </Container>
    );
  }

  // Initial loading error
  if (error && !hasLoaded) {
    return (
      <Container>
        <EmptyError>
          <FiAlertCircle />

          <h3>Unable to Load Dashboard</h3>

          <p>{error}</p>

          <RefreshButton
            type="button"
            onClick={fetchDashboard}
            $loading={loading}
            disabled={loading}
          >
            <FiRefreshCw />
            Try Again
          </RefreshButton>
        </EmptyError>
      </Container>
    );
  }

  return (
    <Container>
      {/* HEADER */}
      <Header>
        <div>
          <h2>Agent Dashboard</h2>

          <p>Welcome back. Here's an overview of your properties.</p>
        </div>

        <HeaderActions>
          <RefreshButton
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            $loading={loading}
          >
            <FiRefreshCw />
            {loading ? "Refreshing..." : "Refresh"}
          </RefreshButton>

          <ActionButton to="/add-property" $primary>
            <FiPlus />
            Add Property
          </ActionButton>
        </HeaderActions>
      </Header>

      {/* REFRESH ERROR */}
      {error && (
        <ErrorMessage>
          <span>{error}</span>

          <RetryButton
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
          >
            <FiRefreshCw />
            Retry
          </RetryButton>
        </ErrorMessage>
      )}

      {/* STATISTICS */}
      <StatsGrid>
        <StatCard>
          <div className="icon">
            <FiHome />
          </div>

          <div>
            <span>Total Properties</span>
            <strong>{totalProperties.toLocaleString()}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiCheckCircle />
          </div>

          <div>
            <span>Approved Properties</span>
            <strong>{approvedProperties.toLocaleString()}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiClock />
          </div>

          <div>
            <span>Pending Approval</span>
            <strong>{pendingProperties.toLocaleString()}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiStar />
          </div>

          <div>
            <span>Featured Properties</span>
            <strong>{featuredProperties.toLocaleString()}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiEye />
          </div>

          <div>
            <span>Total Views</span>
            <strong>{totalViews.toLocaleString()}</strong>
          </div>
        </StatCard>
      </StatsGrid>

      {/* PERFORMANCE SUMMARY */}
      <SummaryGrid>
        <SummaryCard>
          <h4>Property Approval Rate</h4>

          <ProgressInfo>
            <span>Approved properties</span>
            <strong>{approvalPercentage}%</strong>
          </ProgressInfo>

          <ProgressTrack $percentage={approvalPercentage}>
            <div />
          </ProgressTrack>

          <ProgressInfo style={{ marginTop: 10, marginBottom: 0 }}>
            <span>
              {approvedProperties} of {totalProperties} properties
            </span>
          </ProgressInfo>
        </SummaryCard>

        <SummaryCard>
          <h4>Property Overview</h4>

          <ProgressInfo>
            <span>Featured properties</span>
            <strong>{featuredProperties}</strong>
          </ProgressInfo>

          <ProgressInfo>
            <span>Pending properties</span>
            <strong>{pendingProperties}</strong>
          </ProgressInfo>

          <ProgressInfo>
            <span>Approved properties</span>
            <strong>{approvedProperties}</strong>
          </ProgressInfo>
        </SummaryCard>
      </SummaryGrid>

      {/* RECENT PROPERTIES */}
      <Section>
        <SectionHeader>
          <h3>Recent Properties</h3>

          <Link to="/agent/properties">
            View All <FiArrowUpRight />
          </Link>
        </SectionHeader>

        {recentProperties.length === 0 ? (
          <Message>
            <FiHome />

            <p>You haven't added any properties yet.</p>

            <ActionButton to="/add-property" $primary>
              <FiPlus />
              Add Your First Property
            </ActionButton>
          </Message>
        ) : (
          <PropertyList>
            {recentProperties.map((property) => {
              const firstImage = property.images?.[0]?.url;

              return (
                <PropertyItem key={property._id}>
                  {firstImage ? (
                    <PropertyImage
                      src={firstImage}
                      alt={property.title || "Property"}
                      loading="lazy"
                    />
                  ) : (
                    <PropertyPlaceholder>
                      <FiHome />
                    </PropertyPlaceholder>
                  )}

                  <PropertyInfo>
                    <h4 title={property.title}>
                      {property.title || "Untitled Property"}
                    </h4>

                    <p>
                      <FiMapPin />

                      {property.location?.area
                        ? `${property.location.area}, `
                        : ""}

                      {property.location?.city || "Location unavailable"}
                    </p>

                    <strong>
                      {formatPrice(property.price, property.currency)}
                    </strong>
                  </PropertyInfo>

                  <PropertyMeta>
                    <Status $approved={property.approved}>
                      {property.approved ? "Approved" : "Pending"}
                    </Status>

                    {property.featured && (
                      <FeaturedBadge>
                        <FiStar />
                        Featured
                      </FeaturedBadge>
                    )}

                    <Views>
                      <FiEye />
                      {(Number(property.views) || 0).toLocaleString()} views
                    </Views>

                    <span
                      style={{
                        color: "#aaa",
                        fontSize: "11px",
                      }}
                    >
                      {formatDate(property.createdAt)}
                    </span>

                    <DetailsLink to={`/agent/properties/${property._id}`}>
                      View Details
                      <FiExternalLink />
                    </DetailsLink>
                  </PropertyMeta>
                </PropertyItem>
              );
            })}
          </PropertyList>
        )}
      </Section>
    </Container>
  );
};

export default AgentDashboard;
