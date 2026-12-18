import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import {
  FiArrowLeft,
  FiEdit,
  FiEye,
  FiMapPin,
  FiHome,
  FiDroplet,
  FiMaximize,
} from "react-icons/fi";
import api from "../utils/request";

const AgentPropertyDetails = () => {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProperty = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/agent/properties/${id}`);

      setProperty(response.data.data);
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

  if (loading) {
    return <Message>Loading property details...</Message>;
  }

  if (error) {
    return (
      <ErrorContainer>
        <h3>{error}</h3>
        <Link to="/agent/properties">Back to My Properties</Link>
      </ErrorContainer>
    );
  }

  if (!property) return null;

  const imageUrl = (image) => (typeof image === "string" ? image : image?.url);

  return (
    <Container>
      <BackLink to="/agent/properties">
        <FiArrowLeft /> Back to My Properties
      </BackLink>

      <Header>
        <div>
          <h1>{property.title}</h1>
          <Location>
            <FiMapPin />
            {property.location?.area}, {property.location?.city}
          </Location>
        </div>

        <EditButton to={`/agent/properties/${id}/edit`}>
          <FiEdit /> Edit Property
        </EditButton>
      </Header>

      <StatusRow>
        <Status approved={property.approved}>
          {property.approved ? "Approved" : "Pending Approval"}
        </Status>

        <PropertyStatus>{property.status}</PropertyStatus>

        {property.featured && <FeaturedBadge>Featured</FeaturedBadge>}
      </StatusRow>

      <Gallery>
        {property.images?.length > 0 ? (
          property.images.map((image, index) => (
            <GalleryImage
              key={image.publicId || image.url || index}
              src={imageUrl(image)}
              alt={`${property.title} ${index + 1}`}
            />
          ))
        ) : (
          <NoImage>No images available</NoImage>
        )}
      </Gallery>

      <ContentGrid>
        <MainContent>
          <Section>
            <h2>Property Overview</h2>

            <Price>
              {property.currency || "AED"}{" "}
              {Number(property.price).toLocaleString()}
              <small> / {property.purpose}</small>
            </Price>

            <Features>
              <Feature>
                <FiHome />
                <strong>{property.bedrooms ?? "—"}</strong>
                <span>Bedrooms</span>
              </Feature>

              <Feature>
                <FiDroplet />
                <strong>{property.bathrooms ?? "—"}</strong>
                <span>Bathrooms</span>
              </Feature>

              <Feature>
                <FiMaximize />
                <strong>{property.area ?? "—"}</strong>
                <span>{property.areaUnit || "Area"}</span>
              </Feature>

              <Feature>
                <FiEye />
                <strong>{property.views ?? 0}</strong>
                <span>Views</span>
              </Feature>
            </Features>
          </Section>

          <Section>
            <h2>Description</h2>
            <Description>
              {property.description || "No description available."}
            </Description>
          </Section>

          {property.amenities?.length > 0 && (
            <Section>
              <h2>Amenities</h2>
              <Amenities>
                {property.amenities.map((amenity, index) => (
                  <Amenity key={`${amenity}-${index}`}>{amenity}</Amenity>
                ))}
              </Amenities>
            </Section>
          )}
        </MainContent>

        <SideContent>
          <Section>
            <h2>Property Information</h2>

            <InfoRow>
              <span>Property Type</span>
              <strong>{property.propertyType}</strong>
            </InfoRow>

            <InfoRow>
              <span>Purpose</span>
              <strong>{property.purpose}</strong>
            </InfoRow>

            <InfoRow>
              <span>City</span>
              <strong>{property.location?.city || "—"}</strong>
            </InfoRow>

            <InfoRow>
              <span>Area</span>
              <strong>{property.location?.area || "—"}</strong>
            </InfoRow>

            <InfoRow>
              <span>Created</span>
              <strong>
                {property.createdAt
                  ? new Date(property.createdAt).toLocaleDateString()
                  : "—"}
              </strong>
            </InfoRow>
          </Section>
        </SideContent>
      </ContentGrid>
    </Container>
  );
};

export default AgentPropertyDetails;

// ================= STYLES =================

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;

  @media (max-width: 600px) {
    padding: 18px;
  }
`;

const Message = styled.div`
  padding: 60px 20px;
  text-align: center;
  color: #666;
`;

const ErrorContainer = styled.div`
  padding: 60px 20px;
  text-align: center;

  h3 {
    color: #b42318;
    margin-bottom: 15px;
  }

  a {
    color: #173c32;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #666;
  text-decoration: none;
  margin-bottom: 28px;

  &:hover {
    color: #173c32;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 20px;

  h1 {
    color: #173c32;
    font-size: 27px;
    margin: 0 0 10px;
  }
`;

const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: #777;
`;

const EditButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  background: #173c32;
  color: white;
  border-radius: 7px;
  text-decoration: none;

  &:hover {
    background: #245447;
  }
`;

const StatusRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 22px;
`;

const Status = styled.span`
  padding: 7px 12px;
  border-radius: 20px;
  font-size: 12px;
  background: ${({ approved }) => (approved ? "#e4f4eb" : "#fff3dc")};
  color: ${({ approved }) => (approved ? "#237a4b" : "#9a6700")};
`;

const PropertyStatus = styled.span`
  padding: 7px 12px;
  border-radius: 20px;
  background: #eee;
  color: #555;
  font-size: 12px;
  text-transform: capitalize;
`;

const FeaturedBadge = styled.span`
  padding: 7px 12px;
  border-radius: 20px;
  background: #f8eedb;
  color: #9a7135;
  font-size: 12px;
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 28px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const GalleryImage = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 10px;

  &:first-child {
    grid-column: span 2;
    height: 420px;

    @media (max-width: 600px) {
      grid-column: span 1;
      height: 260px;
    }
  }
`;

const NoImage = styled.div`
  grid-column: 1 / -1;
  padding: 70px;
  background: #eee;
  text-align: center;
  border-radius: 10px;
  color: #777;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 22px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div``;
const SideContent = styled.div``;

const Section = styled.section`
  background: white;
  padding: 24px;
  border-radius: 10px;
  margin-bottom: 20px;
  border: 1px solid #eee;

  h2 {
    color: #173c32;
    font-size: 19px;
    margin: 0 0 20px;
  }
`;

const Price = styled.div`
  color: #173c32;
  font-size: 25px;
  font-weight: 700;
  margin-bottom: 25px;

  small {
    font-size: 13px;
    color: #888;
    font-weight: 400;
    text-transform: capitalize;
  }
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Feature = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 15px 5px;
  background: #f7f8f6;
  border-radius: 8px;
  color: #173c32;

  svg {
    font-size: 19px;
  }

  strong {
    font-size: 17px;
  }

  span {
    color: #888;
    font-size: 11px;
    text-align: center;
  }
`;

const Description = styled.p`
  color: #666;
  line-height: 1.8;
  white-space: pre-line;
`;

const Amenities = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Amenity = styled.span`
  padding: 9px 13px;
  background: #f2f5f2;
  color: #345b4c;
  border-radius: 6px;
  font-size: 13px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid #eee;
  font-size: 13px;

  &:last-child {
    border-bottom: none;
  }

  span {
    color: #888;
  }

  strong {
    color: #333;
    text-align: right;
    text-transform: capitalize;
  }
`;
