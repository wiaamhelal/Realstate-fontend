import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import {
  FiArrowLeft,
  FiMapPin,
  FiHome,
  FiCheckCircle,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import api from "../../utils/request";

const Page = styled.div`
  color: #173c32;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 25px;

  h1 {
    margin: 0;
    font-size: 25px;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #173c32;
  text-decoration: none;
  font-size: 13px;
`;

const Card = styled.section`
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  padding: 22px;
  margin-bottom: 20px;
`;

const ActionsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 18px;
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 17px;
  border: 1px solid
    ${({ $variant }) => ($variant === "danger" ? "#e7caca" : "#dce5df")};
  border-radius: 7px;
  background: ${({ $variant }) =>
    $variant === "primary"
      ? "#173c32"
      : $variant === "danger"
      ? "#fff5f5"
      : "#fff"};
  color: ${({ $variant }) =>
    $variant === "primary"
      ? "#fff"
      : $variant === "danger"
      ? "#bd3b3b"
      : "#173c32"};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const ActionMessage = styled.p`
  margin: 15px 0 0;
  color: ${({ $error }) => ($error ? "#bd3b3b" : "#23834d")};
  font-size: 13px;
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;

  img {
    width: 100%;
    height: 175px;
    object-fit: cover;
    border-radius: 8px;
  }
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
`;

const InfoItem = styled.div`
  span {
    display: block;
    color: #929992;
    font-size: 12px;
    margin-bottom: 6px;
  }

  strong {
    font-size: 14px;
    color: #173c32;
    overflow-wrap: anywhere;
  }
`;

const Message = styled.div`
  padding: 50px 20px;
  text-align: center;
  color: #858b86;
`;

const formatPrice = (price, currency) =>
  `${currency || "AED"} ${Number(price || 0).toLocaleString("en-US")}`;

const AdminPropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchProperty = useCallback(async () => {
    try {
      const response = await api.get(`/admin/properties/${id}`);
      setProperty(response.data.property);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load property details."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]);

  const handleApprove = async () => {
    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      await api.patch(`/admin/properties/${id}/approve`);

      await fetchProperty();

      setActionSuccess("Property approved successfully.");
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to approve property."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleFeatured = async () => {
    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      await api.patch(`/admin/properties/${id}/featured`, {
        featured: !property.featured,
      });

      await fetchProperty();

      setActionSuccess(
        property.featured
          ? "Property removed from featured."
          : "Property added to featured successfully."
      );
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to update featured status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this property and its images?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      await api.delete(`/admin/properties/${id}`);

      navigate("/admin/properties", {
        replace: true,
        state: { message: "Property deleted successfully." },
      });
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to delete property."
      );
      setActionLoading(false);
    }
  };

  if (loading) return <Message>Loading property details...</Message>;
  if (error) return <Message>{error}</Message>;
  if (!property) return <Message>Property not found.</Message>;

  const agent = property.agent;

  return (
    <Page>
      <Header>
        <div>
          <h1>Property Details</h1>
        </div>

        <BackLink to="/admin/properties">
          <FiArrowLeft />
          Back to Properties
        </BackLink>
      </Header>

      {/* QUICK ACTIONS */}
      <Card>
        <h3>Quick Actions</h3>

        <ActionsGrid>
          {!property.approved && (
            <ActionButton
              $variant="primary"
              onClick={handleApprove}
              disabled={actionLoading}
            >
              <FiCheckCircle />
              Approve Property
            </ActionButton>
          )}

          <ActionButton onClick={handleToggleFeatured} disabled={actionLoading}>
            <FiStar />
            {property.featured ? "Remove Featured" : "Make Featured"}
          </ActionButton>

          <ActionButton
            $variant="danger"
            onClick={handleDelete}
            disabled={actionLoading}
          >
            <FiTrash2 />
            Delete Property
          </ActionButton>
        </ActionsGrid>

        {actionLoading && <ActionMessage>Processing action...</ActionMessage>}

        {actionError && <ActionMessage $error>{actionError}</ActionMessage>}

        {actionSuccess && <ActionMessage>{actionSuccess}</ActionMessage>}
      </Card>

      {/* PROPERTY OVERVIEW */}
      <Card>
        <h2>{property.title}</h2>

        <p>
          <FiMapPin />{" "}
          {property.location?.area ? `${property.location.area}, ` : ""}
          {property.location?.city || "Unknown location"}
        </p>

        <h3>{formatPrice(property.price, property.currency)}</h3>

        <p>{property.description || "No description available."}</p>
      </Card>

      {/* PROPERTY IMAGES */}
      <Card>
        <h3>Property Images</h3>

        {property.images?.length > 0 ? (
          <Gallery>
            {property.images.map((image, index) => (
              <img
                key={image.publicId || image.url || index}
                src={image.url}
                alt={`${property.title} ${index + 1}`}
              />
            ))}
          </Gallery>
        ) : (
          <Message>No images available.</Message>
        )}
      </Card>

      {/* PROPERTY INFORMATION */}
      <Card>
        <h3>Property Information</h3>

        <InfoGrid>
          <InfoItem>
            <span>Property Type</span>
            <strong>{property.propertyType || "—"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Purpose</span>
            <strong>{property.purpose || "—"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Bedrooms</span>
            <strong>{property.bedrooms ?? "—"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Bathrooms</span>
            <strong>{property.bathrooms ?? "—"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Area</span>
            <strong>
              {property.area ?? "—"} {property.areaUnit || ""}
            </strong>
          </InfoItem>

          <InfoItem>
            <span>Status</span>
            <strong>{property.status || "—"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Approved</span>
            <strong>{property.approved ? "Yes" : "No"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Featured</span>
            <strong>{property.featured ? "Yes" : "No"}</strong>
          </InfoItem>

          <InfoItem>
            <span>Views</span>
            <strong>{property.views ?? 0}</strong>
          </InfoItem>
        </InfoGrid>
      </Card>

      {/* AGENT INFORMATION */}
      <Card>
        <h3>Agent Information</h3>

        {agent ? (
          <InfoGrid>
            <InfoItem>
              <span>Name</span>
              <strong>
                {[agent.firstName, agent.lastName].filter(Boolean).join(" ") ||
                  "—"}
              </strong>
            </InfoItem>

            <InfoItem>
              <span>Email</span>
              <strong>{agent.email || "—"}</strong>
            </InfoItem>

            <InfoItem>
              <span>Phone</span>
              <strong>{agent.phone || "—"}</strong>
            </InfoItem>
          </InfoGrid>
        ) : (
          <Message>
            <FiHome /> No agent information available.
          </Message>
        )}
      </Card>
    </Page>
  );
};

export default AdminPropertyDetails;
