import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import {
  FiUsers,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiUserCheck,
  FiUserX,
  FiX,
  FiMail,
  FiPhone,
  FiCalendar,
  FiHome,
  FiRefreshCw,
} from "react-icons/fi";
import api from "../utils/request";

// ===============================
// STYLES
// ===============================

const Page = styled.div`
  width: 100%;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;

  h1 {
    color: #173c32;
    font-size: 27px;
    margin: 0 0 7px;
  }

  p {
    color: #777;
    margin: 0;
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
  background: white;
  border: 1px solid #e5e7e5;
  border-radius: 8px;
  color: #173c32;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    background: #f7f8f6;
  }
`;

const Filters = styled.form`
  display: grid;
  grid-template-columns: minmax(200px, 1fr) 170px 170px auto;
  gap: 12px;
  padding: 18px;
  background: white;
  border: 1px solid #e8eae8;
  border-radius: 12px;
  margin-bottom: 22px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const SearchWrapper = styled.div`
  position: relative;

  svg {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #888;
  }

  input {
    padding-left: 40px;
  }
`;

const FilterInput = styled.input`
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 1px solid #e1e5e1;
  border-radius: 7px;
  outline: none;
  color: #333;
  background: white;

  &:focus {
    border-color: #b89564;
  }
`;

const FilterSelect = styled.select`
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 1px solid #e1e5e1;
  border-radius: 7px;
  outline: none;
  background: white;
  color: #444;

  &:focus {
    border-color: #b89564;
  }
`;

const SearchButton = styled.button`
  height: 43px;
  padding: 0 20px;
  border: none;
  border-radius: 7px;
  background: #173c32;
  color: white;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #245346;
  }
`;

const TableCard = styled.div`
  background: white;
  border: 1px solid #e8eae8;
  border-radius: 12px;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;

  h3 {
    margin: 0;
    color: #173c32;
    font-size: 17px;
  }

  span {
    color: #888;
    font-size: 13px;
  }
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
    text-align: left;
    padding: 15px 18px;
    background: #f8f9f7;
    color: #777;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    font-weight: 600;
  }

  td {
    padding: 16px 18px;
    border-bottom: 1px solid #f0f0f0;
    color: #444;
    font-size: 13px;
  }

  tbody tr:hover {
    background: #fafbf9;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;

  img,
  .avatar {
    width: 39px;
    height: 39px;
    border-radius: 50%;
    object-fit: cover;
    background: #e9eee9;
  }

  .avatar {
    display: flex;
    justify-content: center;
    align-items: center;
    color: #173c32;
    font-weight: 700;
    font-size: 14px;
  }

  strong {
    display: block;
    color: #263b32;
    font-size: 13px;
    margin-bottom: 4px;
  }

  small {
    color: #888;
    font-size: 11px;
  }
`;

const Badge = styled.span`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $type }) =>
    $type === "admin"
      ? "#f1e8d9"
      : $type === "agent"
      ? "#e4eee9"
      : $type === "active"
      ? "#e6f3e9"
      : "#f1eeee"};
  color: ${({ $type }) =>
    $type === "admin"
      ? "#997344"
      : $type === "agent"
      ? "#245c45"
      : $type === "active"
      ? "#27834a"
      : "#a04d4d"};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const ActionButton = styled.button`
  width: 33px;
  height: 33px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #e7e9e7;
  border-radius: 6px;
  background: white;
  color: ${({ $danger }) => ($danger ? "#bd5555" : "#173c32")};
  cursor: pointer;

  &:hover {
    background: ${({ $danger }) => ($danger ? "#fff1f1" : "#edf3ef")};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 18px 20px;
  border-top: 1px solid #eee;

  p {
    margin: 0;
    color: #888;
    font-size: 13px;
  }

  div {
    display: flex;
    gap: 7px;
  }

  @media (max-width: 500px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const PageButton = styled.button`
  width: 34px;
  height: 34px;
  border: 1px solid ${({ $active }) => ($active ? "#173c32" : "#e5e7e5")};
  border-radius: 6px;
  background: ${({ $active }) => ($active ? "#173c32" : "white")};
  color: ${({ $active }) => ($active ? "white" : "#444")};
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Message = styled.div`
  padding: 45px 20px;
  text-align: center;
  color: #888;

  svg {
    font-size: 30px;
    margin-bottom: 12px;
    color: #b89564;
  }

  p {
    margin: 8px 0 0;
    font-size: 14px;
  }
`;

const ErrorMessage = styled.div`
  padding: 14px 17px;
  margin-bottom: 18px;
  background: #fff0f0;
  border: 1px solid #f1d0d0;
  border-radius: 8px;
  color: #a33d3d;
  font-size: 13px;
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

const Modal = styled.div`
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  overflow-y: auto;
  background: white;
  border-radius: 13px;
  padding: 25px;

  @media (max-width: 500px) {
    padding: 18px;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;

  h2 {
    margin: 0;
    color: #173c32;
    font-size: 20px;
  }

  button {
    border: none;
    background: transparent;
    font-size: 21px;
    color: #777;
    cursor: pointer;
  }
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 25px;

  @media (max-width: 450px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;

  svg {
    color: #b89564;
    margin-top: 3px;
  }

  strong {
    display: block;
    font-size: 12px;
    color: #888;
    margin-bottom: 5px;
  }

  span {
    font-size: 13px;
    color: #333;
    overflow-wrap: anywhere;
  }
`;

const PropertyList = styled.div`
  border-top: 1px solid #eee;
  padding-top: 18px;

  h3 {
    color: #173c32;
    font-size: 15px;
    margin: 0 0 14px;
  }
`;

const PropertyItem = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;

  strong {
    display: block;
    color: #333;
    font-size: 13px;
    margin-bottom: 5px;
  }

  small {
    color: #888;
    font-size: 11px;
  }

  span {
    color: #173c32;
    font-weight: 600;
    font-size: 12px;
    white-space: nowrap;
  }
`;

// ===============================
// COMPONENT
// ===============================

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 0,
    limit: 10,
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");

  const [selectedUser, setSelectedUser] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  // ===============================
  // FETCH USERS
  // ===============================

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/users", {
        params: {
          page: pagination.page,
          limit: pagination.limit,
          search,
          role,
          status,
        },
      });

      setUsers(response.data.data.users);
      setPagination((prev) => ({
        ...prev,
        ...response.data.data.pagination,
      }));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, search, role, status]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // ===============================
  // SEARCH
  // ===============================

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
    setSearch(searchInput.trim());
  };

  // ===============================
  // FILTERS
  // ===============================

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  // ===============================
  // USER DETAILS
  // ===============================

  const handleViewUser = async (id) => {
    try {
      setSelectedUser(null);
      setDetailsError("");
      setDetailsLoading(true);

      const response = await api.get(`/admin/users/${id}`);

      setSelectedUser(response.data.data);
    } catch (err) {
      setDetailsError(
        err.response?.data?.message || "Unable to load user details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetails = () => {
    setSelectedUser(null);
    setDetailsError("");
  };

  // ===============================
  // PROMOTE USER
  // ===============================

  const handlePromote = async (user) => {
    const confirmed = window.confirm(
      `Promote ${user.firstName} ${user.lastName} to Agent?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(user._id);

      await api.patch(`/admin/users/${user._id}/promote`);

      await fetchUsers();

      if (selectedUser?.user?._id === user._id) {
        await handleViewUser(user._id);
      }
    } catch (err) {
      window.alert(err.response?.data?.message || "Unable to promote user.");
    } finally {
      setActionLoading("");
    }
  };

  // ===============================
  // ACTIVATE / DEACTIVATE
  // ===============================

  const handleToggleStatus = async (user) => {
    const nextStatus = !user.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus ? "activate" : "deactivate"
      } this account?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(user._id);

      await api.patch(`/admin/users/${user._id}/status`, {
        isActive: nextStatus,
      });

      await fetchUsers();

      if (selectedUser?.user?._id === user._id) {
        await handleViewUser(user._id);
      }
    } catch (err) {
      window.alert(
        err.response?.data?.message || "Unable to update user status."
      );
    } finally {
      setActionLoading("");
    }
  };

  // ===============================
  // HELPERS
  // ===============================

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (price, currency = "AED") => {
    return `${currency} ${Number(price || 0).toLocaleString()}`;
  };

  return (
    <Page>
      <PageHeader>
        <div>
          <h1>Users Management</h1>
          <p>Manage buyers, agents, and user accounts.</p>
        </div>

        <RefreshButton onClick={fetchUsers} disabled={loading}>
          <FiRefreshCw />
          Refresh
        </RefreshButton>
      </PageHeader>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <Filters onSubmit={handleSearch}>
        <SearchWrapper>
          <FiSearch />
          <FilterInput
            type="text"
            placeholder="Search name or email..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </SearchWrapper>

        <FilterSelect value={role} onChange={handleRoleChange}>
          <option value="all">All Roles</option>
          <option value="buyer">Buyers</option>
          <option value="agent">Agents</option>
          <option value="admin">Admins</option>
        </FilterSelect>

        <FilterSelect value={status} onChange={handleStatusChange}>
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </FilterSelect>

        <SearchButton type="submit">Search</SearchButton>
      </Filters>

      <TableCard>
        <TableHeader>
          <h3>
            <FiUsers style={{ marginRight: 8, verticalAlign: "middle" }} />
            All Users
          </h3>
          <span>{pagination.total} users found</span>
        </TableHeader>

        {loading ? (
          <Message>
            <FiRefreshCw />
            <p>Loading users...</p>
          </Message>
        ) : users.length === 0 ? (
          <Message>
            <FiUsers />
            <p>No users found.</p>
          </Message>
        ) : (
          <>
            <TableWrapper>
              <Table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <UserInfo>
                          {user.profileImage ? (
                            <img src={user.profileImage} alt="" />
                          ) : (
                            <div className="avatar">
                              {user.firstName?.charAt(0)?.toUpperCase()}
                            </div>
                          )}

                          <div>
                            <strong>
                              {user.firstName} {user.lastName}
                            </strong>
                            <small>{user.email}</small>
                          </div>
                        </UserInfo>
                      </td>

                      <td>
                        <Badge $type={user.role}>{user.role}</Badge>
                      </td>

                      <td>
                        <Badge $type={user.isActive ? "active" : "inactive"}>
                          {user.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>

                      <td>{formatDate(user.createdAt)}</td>

                      <td>
                        <Actions>
                          <ActionButton
                            title="View details"
                            onClick={() => handleViewUser(user._id)}
                          >
                            <FiEye />
                          </ActionButton>

                          {user.role === "buyer" && (
                            <ActionButton
                              title="Promote to agent"
                              disabled={actionLoading === user._id}
                              onClick={() => handlePromote(user)}
                            >
                              <FiUserCheck />
                            </ActionButton>
                          )}

                          {user.role !== "admin" && (
                            <ActionButton
                              title={user.isActive ? "Deactivate" : "Activate"}
                              $danger={user.isActive}
                              disabled={actionLoading === user._id}
                              onClick={() => handleToggleStatus(user)}
                            >
                              {user.isActive ? <FiUserX /> : <FiUserCheck />}
                            </ActionButton>
                          )}
                        </Actions>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </TableWrapper>

            <Pagination>
              <p>
                Showing {users.length} of {pagination.total} users
              </p>

              <div>
                <PageButton
                  disabled={!pagination.hasPrevPage}
                  onClick={() =>
                    setPagination((prev) => ({
                      ...prev,
                      page: prev.page - 1,
                    }))
                  }
                >
                  <FiChevronLeft />
                </PageButton>

                <PageButton $active>{pagination.page}</PageButton>

                <PageButton
                  disabled={!pagination.hasNextPage}
                  onClick={() =>
                    setPagination((prev) => ({
                      ...prev,
                      page: prev.page + 1,
                    }))
                  }
                >
                  <FiChevronRight />
                </PageButton>
              </div>
            </Pagination>
          </>
        )}
      </TableCard>

      {/* USER DETAILS MODAL */}

      {(detailsLoading || detailsError || selectedUser) && (
        <Overlay onClick={closeDetails}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>User Details</h2>
              <button onClick={closeDetails}>
                <FiX />
              </button>
            </ModalHeader>

            {detailsLoading ? (
              <Message>
                <FiRefreshCw />
                <p>Loading user details...</p>
              </Message>
            ) : detailsError ? (
              <ErrorMessage>{detailsError}</ErrorMessage>
            ) : selectedUser ? (
              <>
                <DetailGrid>
                  <DetailItem>
                    <FiUsers />
                    <div>
                      <strong>Full Name</strong>
                      <span>
                        {selectedUser.user.firstName}{" "}
                        {selectedUser.user.lastName}
                      </span>
                    </div>
                  </DetailItem>

                  <DetailItem>
                    <FiMail />
                    <div>
                      <strong>Email</strong>
                      <span>{selectedUser.user.email}</span>
                    </div>
                  </DetailItem>

                  <DetailItem>
                    <FiPhone />
                    <div>
                      <strong>Phone</strong>
                      <span>{selectedUser.user.phone || "Not provided"}</span>
                    </div>
                  </DetailItem>

                  <DetailItem>
                    <FiCalendar />
                    <div>
                      <strong>Joined</strong>
                      <span>{formatDate(selectedUser.user.createdAt)}</span>
                    </div>
                  </DetailItem>

                  <DetailItem>
                    <FiUsers />
                    <div>
                      <strong>Role</strong>
                      <span>{selectedUser.user.role}</span>
                    </div>
                  </DetailItem>

                  <DetailItem>
                    <FiUserCheck />
                    <div>
                      <strong>Account Status</strong>
                      <span>
                        {selectedUser.user.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </DetailItem>
                </DetailGrid>

                {selectedUser.user.role === "buyer" && (
                  <SearchButton
                    type="button"
                    onClick={() => handlePromote(selectedUser.user)}
                    disabled={actionLoading === selectedUser.user._id}
                    style={{ marginBottom: 20 }}
                  >
                    <FiUserCheck style={{ marginRight: 7 }} />
                    Promote to Agent
                  </SearchButton>
                )}

                {selectedUser.user.role !== "admin" && (
                  <SearchButton
                    type="button"
                    onClick={() => handleToggleStatus(selectedUser.user)}
                    disabled={actionLoading === selectedUser.user._id}
                    style={{
                      marginBottom: 20,
                      marginLeft: 10,
                      background: selectedUser.user.isActive
                        ? "#a94b4b"
                        : "#27834a",
                    }}
                  >
                    {selectedUser.user.isActive
                      ? "Deactivate Account"
                      : "Activate Account"}
                  </SearchButton>
                )}

                <PropertyList>
                  <h3>
                    <FiHome
                      style={{ marginRight: 7, verticalAlign: "middle" }}
                    />
                    Associated Properties (
                    {selectedUser.properties?.length || 0})
                  </h3>

                  {!selectedUser.properties?.length ? (
                    <p style={{ color: "#888", fontSize: 13 }}>
                      No properties associated with this user.
                    </p>
                  ) : (
                    selectedUser.properties.map((property) => (
                      <PropertyItem key={property._id}>
                        <div>
                          <strong>{property.title}</strong>
                          <small>
                            {property.location?.city || "Unknown location"} ·{" "}
                            {property.status}
                          </small>
                        </div>

                        <span>
                          {formatPrice(property.price, property.currency)}
                        </span>
                      </PropertyItem>
                    ))
                  )}
                </PropertyList>
              </>
            ) : null}
          </Modal>
        </Overlay>
      )}
    </Page>
  );
};

export default AdminUsers;
