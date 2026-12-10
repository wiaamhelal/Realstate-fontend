import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import {
  FiSearch,
  FiStar,
  FiTrash2,
  FiRefreshCw,
  FiHome,
  FiMapPin,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

import { Link } from "react-router-dom";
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

const FiltersCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 22px;
`;

const SearchWrapper = styled.div`
  flex: 1;
  min-width: 220px;
  position: relative;

  svg {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #929992;
    font-size: 17px;
  }

  input {
    width: 100%;
    height: 42px;
    padding: 0 13px 0 40px;
    border: 1px solid #e5e9e4;
    border-radius: 7px;
    outline: none;
    color: #173c32;
    font-size: 13px;
    box-sizing: border-box;

    &:focus {
      border-color: #b89564;
    }

    &::placeholder {
      color: #a2a8a2;
    }
  }
`;

const FilterSelect = styled.select`
  height: 42px;
  min-width: 155px;
  padding: 0 12px;
  border: 1px solid #e5e9e4;
  border-radius: 7px;
  background: #fff;
  color: #525c55;
  font-size: 13px;
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: #b89564;
  }
`;

const RefreshButton = styled.button`
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 13px;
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
  gap: 12px;
  padding: 21px 23px;
  border-bottom: 1px solid #edf0ec;

  h2 {
    color: #173c32;
    font-size: 16px;
    margin: 0;
  }

  span {
    color: #858b86;
    font-size: 12px;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 1050px;
  border-collapse: collapse;

  th {
    padding: 14px 16px;
    background: #fafbf9;
    color: #858b86;
    font-size: 11px;
    font-weight: 600;
    text-align: left;
    text-transform: uppercase;
    white-space: nowrap;
  }

  td {
    padding: 14px 16px;
    border-top: 1px solid #f0f1ef;
    color: #525c55;
    font-size: 12px;
    white-space: nowrap;
  }

  tbody tr:hover {
    background: #fcfdfb;
  }
`;

const PropertyInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 220px;
`;

const PropertyImage = styled.div`
  width: 55px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 7px;
  overflow: hidden;
  background: #edf1ed;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #829087;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  svg {
    font-size: 20px;
  }
`;

const PropertyText = styled.div`
  min-width: 0;

  strong {
    display: block;
    max-width: 175px;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #173c32;
    font-size: 12px;
    font-weight: 600;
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

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $status }) => {
    if ($status === "available") return "#eaf5ee";
    if ($status === "pending approval" || $status === "pending")
      return "#fff5e8";
    if ($status === "sold") return "#eef0fa";
    if ($status === "rented") return "#f1edf8";
    return "#f0f1ef";
  }};
  color: ${({ $status }) => {
    if ($status === "available") return "#39865b";
    if ($status === "pending approval" || $status === "pending")
      return "#c28b35";
    if ($status === "sold") return "#6876b8";
    if ($status === "rented") return "#8765a8";
    return "#777f79";
  }};
`;

const FeaturedButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 95px;
  padding: 8px 10px;
  border: 1px solid ${({ $active }) => ($active ? "#e5d5b8" : "#e5e9e4")};
  border-radius: 7px;
  background: ${({ $active }) => ($active ? "#fbf6ed" : "#fff")};
  color: ${({ $active }) => ($active ? "#b89564" : "#858b86")};
  font-size: 11px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DeleteButton = styled.button`
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #f1d8d5;
  border-radius: 7px;
  background: #fff;
  color: #c35a50;
  font-size: 15px;
  cursor: pointer;

  &:hover {
    background: #fff0ee;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
const EditButton = styled(Link)`
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e5e9e4;
  border-radius: 7px;
  background: #fff;
  color: #173c32;
  font-size: 15px;
  text-decoration: none;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #f5f7f4;
    border-color: #b89564;
    color: #b89564;
  }
`;
const ViewButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 11px;
  border: 1px solid #e5e9e4;
  border-radius: 7px;
  background: #fff;
  color: #173c32;
  font-size: 11px;
  text-decoration: none;
  transition: 0.2s;

  &:hover {
    background: #f5f7f4;
    border-color: #b89564;
    color: #b89564;
  }
`;
const Message = styled.div`
  padding: 42px 20px;
  text-align: center;
  color: #858b86;
  font-size: 13px;
`;

const Feedback = styled.div`
  margin: 16px 20px;
  padding: 12px 14px;
  border-radius: 7px;
  background: ${({ $error }) => ($error ? "#fff0ee" : "#eaf5ee")};
  color: ${({ $error }) => ($error ? "#b54738" : "#39865b")};
  font-size: 13px;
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

const PropertiesManagement = () => {
  const [properties, setProperties] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [pagination, setPagination] = useState({
    page: 1,
    pages: 0,
    total: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadProperties = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        setError("");
        setSuccess("");

        const response = await api.get("/admin/properties", {
          params: {
            page,
            limit: 10,
            status,
            search,
          },
        });

        const result = response.data.data;

        setProperties(result.properties || []);
        setPagination(result.pagination);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load properties. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
    [status, search]
  );

  // Reload from first page when filters change
  useEffect(() => {
    loadProperties(1);
  }, [loadProperties]);

  const handleFeaturedToggle = async (property) => {
    const nextFeatured = !property.featured;

    try {
      setUpdatingId(property._id);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/admin/properties/${property._id}/featured`,
        {
          featured: nextFeatured,
        }
      );

      setProperties((currentProperties) =>
        currentProperties.map((item) =>
          item._id === property._id ? { ...item, featured: nextFeatured } : item
        )
      );

      setSuccess(
        response.data.message || "Featured status updated successfully."
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update featured status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (property) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${property.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(property._id);
      setError("");
      setSuccess("");

      const response = await api.delete(`/admin/properties/${property._id}`);

      const nextPage =
        properties.length === 1 && pagination.page > 1
          ? pagination.page - 1
          : pagination.page;

      await loadProperties(nextPage);

      setSuccess(response.data.message || "Property deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete this property."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHeader>
        <h1>Property Management</h1>
        <p>View, search, filter, and manage all properties on your platform.</p>
      </PageHeader>

      <FiltersCard>
        <SearchWrapper>
          <FiSearch />
          <input
            type="search"
            placeholder="Search by title, city or area..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
        </SearchWrapper>

        <FilterSelect
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="pending">Pending</option>
          <option value="sold">Sold</option>
          <option value="rented">Rented</option>
        </FilterSelect>

        <RefreshButton
          type="button"
          onClick={() => loadProperties(pagination.page)}
          disabled={loading}
        >
          <FiRefreshCw />
          Refresh
        </RefreshButton>
      </FiltersCard>

      <TableCard>
        <TableHeader>
          <h2>All Properties</h2>
          <span>{pagination.total} properties found</span>
        </TableHeader>

        {error && <Feedback $error>{error}</Feedback>}
        {success && <Feedback>{success}</Feedback>}

        {loading ? (
          <Message>Loading properties...</Message>
        ) : properties.length === 0 ? (
          <Message>No properties match your search.</Message>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Purpose</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Featured</th>
                  <th>Added</th>
                  <th>View</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {properties.map((property) => {
                  const imageUrl = property.images?.[0]?.url;
                  const city = property.location?.city || "Unknown";
                  const area = property.location?.area;

                  const statusLabel = property.approved
                    ? property.status || "available"
                    : "pending approval";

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

                          <PropertyText>
                            <strong>{property.title}</strong>
                            <span>
                              <FiMapPin />
                              {area ? `${area}, ` : ""}
                              {city}
                            </span>
                          </PropertyText>
                        </PropertyInfo>
                      </td>

                      <td>{property.propertyType || "—"}</td>
                      <td>{property.purpose || "—"}</td>

                      <td>{formatPrice(property.price, property.currency)}</td>

                      <td>
                        <StatusBadge $status={statusLabel}>
                          {statusLabel}
                        </StatusBadge>
                      </td>

                      <td>
                        <FeaturedButton
                          type="button"
                          $active={Boolean(property.featured)}
                          disabled={
                            updatingId !== null ||
                            deletingId !== null ||
                            !property.approved
                          }
                          onClick={() => handleFeaturedToggle(property)}
                          title={
                            !property.approved
                              ? "Approve this property first"
                              : property.featured
                              ? "Remove from featured"
                              : "Add to featured"
                          }
                        >
                          <FiStar />
                          {updatingId === property._id
                            ? "Updating..."
                            : property.featured
                            ? "Featured"
                            : "Make Featured"}
                        </FeaturedButton>
                      </td>

                      <td>{formatDate(property.createdAt)}</td>
                      <td>
                        <ViewButton
                          to={`/admin/properties/${property._id}`}
                          title="View property details"
                        >
                          <FiEye />
                          View
                        </ViewButton>
                      </td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <EditButton
                            to={`/admin/properties/${property._id}/edit`}
                            title="Edit property"
                            aria-label={`Edit ${property.title}`}
                          >
                            <FiEdit2 />
                          </EditButton>

                          <DeleteButton
                            type="button"
                            title="Delete property"
                            disabled={
                              deletingId !== null || updatingId !== null
                            }
                            onClick={() => handleDelete(property)}
                          >
                            <FiTrash2 />
                          </DeleteButton>
                        </div>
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
                onClick={() => loadProperties(pagination.page - 1)}
              >
                Previous
              </button>

              <button
                type="button"
                disabled={!pagination.hasNextPage}
                onClick={() => loadProperties(pagination.page + 1)}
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

export default PropertiesManagement;
