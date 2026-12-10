import { useEffect, useState } from "react";
import styled from "styled-components";
import {
  FiUsers,
  FiHome,
  FiEye,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiMail,
  FiPhone,
  FiCalendar,
  FiRefreshCw,
} from "react-icons/fi";

import api from "../../utils/request";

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
  gap: 20px;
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

const RefreshButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  background: white;
  color: #173c32;
  cursor: pointer;

  &:hover {
    background: #f7f8f6;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 28px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: white;
  border: 1px solid #eee;
  border-radius: 12px;

  .icon {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 10px;
    background: #f3f5f1;
    color: #b89564;
    font-size: 21px;
    flex-shrink: 0;
  }

  span {
    display: block;
    margin-bottom: 6px;
    color: #888;
    font-size: 13px;
  }

  strong {
    font-size: 23px;
  }
`;

const ContentCard = styled.div`
  padding: 22px;
  background: white;
  border: 1px solid #eee;
  border-radius: 12px;
`;

const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;

  @media (max-width: 650px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  max-width: 400px;
  padding: 0 13px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  color: #999;

  input {
    width: 100%;
    height: 42px;
    border: none;
    outline: none;
    color: #333;
    background: transparent;
  }
`;

const Select = styled.select`
  height: 44px;
  padding: 0 13px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  background: white;
  color: #444;
  outline: none;
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;

  th {
    padding: 14px 12px;
    background: #f8f9f7;
    color: #777;
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    white-space: nowrap;
  }

  td {
    padding: 16px 12px;
    border-bottom: 1px solid #eee;
    font-size: 13px;
    color: #555;
  }

  tbody tr:hover {
    background: #fcfcfb;
  }
`;

const AgentInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 190px;

  .avatar {
    display: grid;
    place-items: center;
    width: 39px;
    height: 39px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #edf1ec;
    color: #173c32;
    font-weight: 600;
  }

  strong {
    display: block;
    margin-bottom: 4px;
    color: #173c32;
    font-size: 13px;
  }

  span {
    color: #999;
    font-size: 12px;
  }
`;

const Status = styled.span`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  background: ${({ $active }) => ($active ? "#e8f4ec" : "#fcebea")};
  color: ${({ $active }) => ($active ? "#27834b" : "#c34d45")};
  font-size: 11px;
  font-weight: 600;
`;

const ViewButton = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border: 1px solid #e7e7e7;
  border-radius: 7px;
  background: white;
  color: #173c32;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    border-color: #b89564;
    color: #b89564;
  }
`;

const EmptyState = styled.div`
  padding: 45px 15px;
  text-align: center;
  color: #999;

  svg {
    margin-bottom: 12px;
    font-size: 30px;
  }

  p {
    margin: 0;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-top: 22px;
  color: #888;
  font-size: 13px;

  div {
    display: flex;
    gap: 8px;
  }

  button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid #e5e5e5;
    border-radius: 7px;
    background: white;
    color: #173c32;
    cursor: pointer;

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
`;

const ErrorMessage = styled.div`
  margin-bottom: 18px;
  padding: 12px 15px;
  border-radius: 8px;
  background: #fff0ef;
  color: #bd4942;
  font-size: 13px;
`;

// ===============================
// AGENT DETAILS MODAL
// ===============================

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.55);
`;

const Modal = styled.div`
  width: 100%;
  max-width: 850px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
  border-radius: 13px;
  background: white;

  @media (max-width: 600px) {
    padding: 17px;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 25px;

  h3 {
    margin: 0 0 6px;
    color: #173c32;
    font-size: 21px;
  }

  p {
    margin: 0;
    color: #999;
    font-size: 13px;
  }

  button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: none;
    border-radius: 7px;
    background: #f5f5f5;
    cursor: pointer;
  }
`;

const AgentContact = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 25px;
  color: #666;
  font-size: 13px;

  div {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const DetailStats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 28px;

  div {
    padding: 16px;
    border-radius: 9px;
    background: #f8f9f7;
  }

  span {
    display: block;
    margin-bottom: 8px;
    color: #888;
    font-size: 11px;
  }

  strong {
    color: #173c32;
    font-size: 21px;
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const SectionTitle = styled.h4`
  margin: 0 0 15px;
  color: #173c32;
  font-size: 16px;
`;

const PropertyRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 13px 0;
  border-bottom: 1px solid #eee;

  strong {
    display: block;
    margin-bottom: 5px;
    color: #333;
    font-size: 13px;
  }

  span {
    color: #999;
    font-size: 12px;
  }

  @media (max-width: 500px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

// ===============================
// HELPERS
// ===============================

const getResponseData = (response) =>
  response?.data?.data || response?.data || {};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// ===============================
// COMPONENT
// ===============================

const AdminAgents = () => {
  const [agents, setAgents] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const limit = 10;

  // Fetch agents and statistics
  const fetchAgents = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        limit,
        search,
        status: statusFilter,
      };

      const [agentsResponse, statsResponse] = await Promise.all([
        api.get("/admin/agents", { params }),
        api.get("/admin/agents/stats"),
      ]);

      const agentsData = getResponseData(agentsResponse);
      const statsData = getResponseData(statsResponse);

      setAgents(
        Array.isArray(agentsData) ? agentsData : agentsData.agents || []
      );

      setPagination(
        agentsData.pagination || {
          total: agentsData.total || 0,
          pages: agentsData.pages || 1,
        }
      );

      setStats(statsData.stats || statsData);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load agents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, [page, search, statusFilter]);

  // Fetch one agent's details
  const handleViewAgent = async (agentId) => {
    try {
      setSelectedAgent(null);
      setDetailsError("");
      setDetailsLoading(true);

      const response = await api.get(`/admin/agents/${agentId}`);
      const data = getResponseData(response);

      setSelectedAgent(data.agent ? data : { agent: data });
    } catch (err) {
      setDetailsError(
        err.response?.data?.message || "Unable to load agent details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const agent = selectedAgent?.agent;
  const agentStats = selectedAgent?.stats || {};
  const agentProperties = selectedAgent?.properties || [];

  return (
    <Container>
      <Header>
        <div>
          <h2>Agent Management</h2>
          <p>Monitor agents, their properties, and performance.</p>
        </div>

        <RefreshButton onClick={fetchAgents}>
          <FiRefreshCw />
          Refresh
        </RefreshButton>
      </Header>

      {/* Statistics */}
      <StatsGrid>
        <StatCard>
          <div className="icon">
            <FiUsers />
          </div>
          <div>
            <span>Total Agents</span>
            <strong>{stats.totalAgents ?? 0}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiUsers />
          </div>
          <div>
            <span>Active Agents</span>
            <strong>{stats.activeAgents ?? 0}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiHome />
          </div>
          <div>
            <span>Total Properties</span>
            <strong>{stats.totalProperties ?? 0}</strong>
          </div>
        </StatCard>

        <StatCard>
          <div className="icon">
            <FiEye />
          </div>
          <div>
            <span>Total Views</span>
            <strong>{(stats.totalViews ?? 0).toLocaleString()}</strong>
          </div>
        </StatCard>
      </StatsGrid>

      <ContentCard>
        <Filters>
          <SearchBox>
            <FiSearch />
            <input
              type="text"
              placeholder="Search agents by name or email..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </SearchBox>

          <Select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value)}
          >
            <option value="">All Agents</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </Filters>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {loading ? (
          <EmptyState>
            <p>Loading agents...</p>
          </EmptyState>
        ) : agents.length === 0 ? (
          <EmptyState>
            <FiUsers />
            <p>No agents found.</p>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Status</th>
                  <th>Properties</th>
                  <th>Approved</th>
                  <th>Pending</th>
                  <th>Total Views</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {agents.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <AgentInfo>
                        <div className="avatar">
                          {item.firstName?.charAt(0)}
                          {item.lastName?.charAt(0)}
                        </div>
                        <div>
                          <strong>
                            {item.firstName} {item.lastName}
                          </strong>
                          <span>{item.email}</span>
                        </div>
                      </AgentInfo>
                    </td>

                    <td>
                      <Status $active={item.isActive}>
                        {item.isActive ? "Active" : "Inactive"}
                      </Status>
                    </td>

                    <td>{item.totalProperties ?? 0}</td>
                    <td>{item.approvedProperties ?? 0}</td>
                    <td>{item.pendingProperties ?? 0}</td>
                    <td>{(item.totalViews ?? 0).toLocaleString()}</td>

                    <td>
                      <ViewButton onClick={() => handleViewAgent(item._id)}>
                        <FiEye />
                        Details
                      </ViewButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        )}

        {!loading && agents.length > 0 && (
          <Pagination>
            <span>Total agents: {pagination.total ?? agents.length}</span>

            <div>
              <button
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                <FiChevronLeft />
              </button>

              <span style={{ alignSelf: "center" }}>
                {page} / {pagination.pages || 1}
              </span>

              <button
                disabled={page >= (pagination.pages || 1)}
                onClick={() => setPage((current) => current + 1)}
              >
                <FiChevronRight />
              </button>
            </div>
          </Pagination>
        )}
      </ContentCard>

      {/* Agent details modal */}
      {(detailsLoading || detailsError || selectedAgent) && (
        <ModalOverlay
          onClick={() => {
            if (!detailsLoading) {
              setSelectedAgent(null);
              setDetailsError("");
            }
          }}
        >
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <div>
                <h3>Agent Details</h3>
                <p>Agent profile and property performance.</p>
              </div>

              <button
                onClick={() => {
                  setSelectedAgent(null);
                  setDetailsError("");
                }}
              >
                <FiX />
              </button>
            </ModalHeader>

            {detailsLoading ? (
              <EmptyState>
                <p>Loading agent details...</p>
              </EmptyState>
            ) : detailsError ? (
              <ErrorMessage>{detailsError}</ErrorMessage>
            ) : agent ? (
              <>
                <AgentContact>
                  <div>
                    <FiUsers />
                    <strong>
                      {agent.firstName} {agent.lastName}
                    </strong>
                  </div>

                  <div>
                    <FiMail />
                    {agent.email}
                  </div>

                  {agent.phone && (
                    <div>
                      <FiPhone />
                      {agent.phone}
                    </div>
                  )}

                  <div>
                    <FiCalendar />
                    Joined {formatDate(agent.createdAt)}
                  </div>
                </AgentContact>

                <DetailStats>
                  <div>
                    <span>Total Properties</span>
                    <strong>{agentStats.totalProperties ?? 0}</strong>
                  </div>

                  <div>
                    <span>Approved</span>
                    <strong>{agentStats.approvedProperties ?? 0}</strong>
                  </div>

                  <div>
                    <span>Pending</span>
                    <strong>{agentStats.pendingProperties ?? 0}</strong>
                  </div>

                  <div>
                    <span>Total Views</span>
                    <strong>
                      {(agentStats.totalViews ?? 0).toLocaleString()}
                    </strong>
                  </div>
                </DetailStats>

                <SectionTitle>Agent Properties</SectionTitle>

                {agentProperties.length === 0 ? (
                  <EmptyState>
                    <FiHome />
                    <p>This agent has not listed any properties yet.</p>
                  </EmptyState>
                ) : (
                  agentProperties.map((property) => (
                    <PropertyRow key={property._id}>
                      <div>
                        <strong>{property.title}</strong>
                        <span>
                          {property.location?.city || "Unknown location"}
                          {" · "}
                          {property.purpose || "—"}
                        </span>
                      </div>

                      <div>
                        <strong>
                          {property.currency || "AED"}{" "}
                          {Number(property.price || 0).toLocaleString()}
                        </strong>
                        <span>
                          {property.approved ? "Approved" : "Pending approval"}
                        </span>
                      </div>
                    </PropertyRow>
                  ))
                )}
              </>
            ) : null}
          </Modal>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default AdminAgents;
