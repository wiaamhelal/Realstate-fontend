import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { FiCheck, FiHome, FiMapPin, FiRefreshCw } from "react-icons/fi";
import api from "../utils/request";

const PageHeader = styled.div`
  margin-bottom: 26px;

  h1 {
    color: #173c32;
    font-size: 27px;
    margin: 0 0 8px;
  }

  p {
    color: #858b86;
    font-size: 14px;
    margin: 0;
  }
`;

const Summary = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  padding: 20px 22px;
  margin-bottom: 22px;

  span {
    color: #858b86;
    font-size: 13px;
  }

  strong {
    display: block;
    color: #173c32;
    font-size: 25px;
    margin-top: 5px;
  }
`;

const TableCard = styled.div`
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 21px 23px;
  border-bottom: 1px solid #edf0ec;

  h2 {
    color: #173c32;
    font-size: 16px;
    margin: 0;
  }
`;

const RefreshButton = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px;
  border: 1px solid #e5e9e4;
  border-radius: 7px;
  background: #fff;
  color: #173c32;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    background: #f5f7f4;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;

  th {
    padding: 14px 18px;
    background: #fafbf9;
    color: #858b86;
    font-size: 11px;
    font-weight: 600;
    text-align: left;
    text-transform: uppercase;
    white-space: nowrap;
  }

  td {
    padding: 15px 18px;
    border-top: 1px solid #f0f1ef;
    color: #525c55;
    font-size: 13px;
    white-space: nowrap;
  }
`;

const PropertyInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 220px;
`;

const PropertyImage = styled.div`
  width: 58px;
  height: 50px;
  border-radius: 7px;
  overflow: hidden;
  background: #edf1ed;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #829087;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  svg {
    font-size: 21px;
  }
`;

const PropertyDetails = styled.div`
  min-width: 0;

  strong {
    display: block;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #173c32;
    font-size: 13px;
  }

  span {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 5px;
    color: #929992;
    font-size: 11px;
  }
`;

const ApproveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 105px;
  padding: 9px 12px;
  border: none;
  border-radius: 7px;
  background: #173c32;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #245646;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Feedback = styled.div`
  margin: 18px 22px;
  padding: 12px 14px;
  border-radius: 7px;
  background: ${({ $error }) => ($error ? "#fff0ee" : "#eaf5ee")};
  color: ${({ $error }) => ($error ? "#b54738" : "#39865b")};
  font-size: 13px;
`;

const EmptyState = styled.div`
  padding: 45px 20px;
  text-align: center;

  svg {
    color: #b89564;
    font-size: 30px;
    margin-bottom: 12px;
  }

  h3 {
    color: #173c32;
    font-size: 16px;
    margin: 0 0 7px;
  }

  p {
    color: #858b86;
    font-size: 13px;
    margin: 0;
  }
`;

const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 17px 22px;
  border-top: 1px solid #edf0ec;

  span {
    color: #858b86;
    font-size: 12px;
  }

  div {
    display: flex;
    gap: 8px;
  }

  button {
    padding: 8px 12px;
    border: 1px solid #e5e9e4;
    border-radius: 6px;
    background: #fff;
    color: #173c32;
    font-size: 12px;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  @media (max-width: 500px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const formatPrice = (price, currency) => {
  return `${currency || "AED"} ${Number(price || 0).toLocaleString("en-US")}`;
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const PendingApprovals = () => {
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 0,
    total: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadPendingProperties = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await api.get("/admin/properties", {
        params: {
          approved: false,
          page,
          limit: 10,
        },
      });

      const result = response.data.data;

      setProperties(result.properties || []);
      setPagination(result.pagination);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load pending properties. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPendingProperties(1);
  }, [loadPendingProperties]);

  const handleApprove = async (propertyId) => {
    try {
      setApprovingId(propertyId);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/admin/properties/${propertyId}/approve`
      );

      //   setSuccess(response.data.message || "Property approved successfully.");

      //   // Reload the current page after approval
      //   const nextPage =
      //     properties.length === 1 && pagination.page > 1
      //       ? pagination.page - 1
      //       : pagination.page;

      //   await loadPendingProperties(nextPage);

      // Reload the current page after approval
      const nextPage =
        properties.length === 1 && pagination.page > 1
          ? pagination.page - 1
          : pagination.page;

      await loadPendingProperties(nextPage);

      setSuccess(response.data.message || "Property approved successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to approve this property. Please try again."
      );
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <>
      <PageHeader>
        <h1>Pending Approvals</h1>
        <p>
          Review submitted properties before making them visible on the website.
        </p>
      </PageHeader>

      <Summary>
        <div>
          <span>Properties awaiting approval</span>
          <strong>{loading ? "—" : pagination.total}</strong>
        </div>
      </Summary>

      <TableCard>
        <TableHeader>
          <h2>Properties to Review</h2>

          <RefreshButton
            type="button"
            onClick={() => loadPendingProperties(pagination.page)}
            disabled={loading}
          >
            <FiRefreshCw />
            Refresh
          </RefreshButton>
        </TableHeader>

        {error && <Feedback $error>{error}</Feedback>}
        {success && <Feedback>{success}</Feedback>}

        {loading ? (
          <EmptyState>
            <p>Loading pending properties...</p>
          </EmptyState>
        ) : properties.length === 0 ? (
          <EmptyState>
            <FiCheck />
            <h3>All caught up!</h3>
            <p>There are no properties waiting for approval.</p>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Purpose</th>
                  <th>Price</th>
                  <th>Agent</th>
                  <th>Submitted</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {properties.map((property) => {
                  const imageUrl = property.images?.[0]?.url;
                  const city = property.location?.city || "Unknown";
                  const area = property.location?.area;

                  const agentName = property.agent
                    ? `${property.agent.firstName || ""} ${
                        property.agent.lastName || ""
                      }`.trim()
                    : "Unknown agent";

                  return (
                    <tr key={property._id}>
                      <td>
                        <PropertyInfo>
                          <PropertyImage>
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={property.title || "Property"}
                              />
                            ) : (
                              <FiHome />
                            )}
                          </PropertyImage>

                          <PropertyDetails>
                            <strong>{property.title}</strong>
                            <span>
                              <FiMapPin />
                              {area ? `${area}, ` : ""}
                              {city}
                            </span>
                          </PropertyDetails>
                        </PropertyInfo>
                      </td>

                      <td>{property.propertyType || "—"}</td>
                      <td>{property.purpose || "—"}</td>

                      <td>{formatPrice(property.price, property.currency)}</td>

                      <td>{agentName || "Unknown agent"}</td>

                      <td>{formatDate(property.createdAt)}</td>

                      <td>
                        <ApproveButton
                          type="button"
                          onClick={() => handleApprove(property._id)}
                          // disabled={approvingId !== null}
                          disabled={true}
                        >
                          <FiCheck />
                          {approvingId === property._id
                            ? "Approving..."
                            : "Approve"}
                        </ApproveButton>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </TableWrapper>
        )}

        {!loading && pagination.total > 0 && (
          <Pagination>
            <span>
              Page {pagination.page} of {pagination.pages}
              {" · "}
              {pagination.total} properties
            </span>

            <div>
              <button
                type="button"
                disabled={!pagination.hasPrevPage}
                onClick={() => loadPendingProperties(pagination.page - 1)}
              >
                Previous
              </button>

              <button
                type="button"
                disabled={!pagination.hasNextPage}
                onClick={() => loadPendingProperties(pagination.page + 1)}
              >
                Next
              </button>
            </div>
          </Pagination>
        )}
      </TableCard>
    </>
  );
};

export default PendingApprovals;
