import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  FiSearch,
  FiPlus,
  FiEye,
  FiEdit2,
  FiMapPin,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import api from "../utils/request";

const AgentProperties = () => {
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
  });

  const [search, setSearch] = useState("");
  const [approval, setApproval] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProperties = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page,
          limit: 10,
          ...(search.trim() && { search: search.trim() }),
          ...(approval && { approval }),
          ...(status && { status }),
        };

        const { data } = await api.get("/agent/properties", { params });

        setProperties(data.data.properties);
        setPagination(data.data.pagination);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your properties."
        );
      } finally {
        setLoading(false);
      }
    },
    [search, approval, status]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProperties(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [fetchProperties]);

  const getLocation = (location) => {
    return [location?.area, location?.city].filter(Boolean).join(", ");
  };

  return (
    <Page>
      <PageHeader>
        <div>
          <Eyebrow>PROPERTY MANAGEMENT</Eyebrow>
          <Heading>My Properties</Heading>
          <Description>
            Manage and track all properties listed under your account.
          </Description>
        </div>

        <AddButton to="/agent/add-property">
          <FiPlus />
          Add Property
        </AddButton>
      </PageHeader>

      <Summary>
        <SummaryNumber>{pagination.total}</SummaryNumber>
        <SummaryLabel>Total Properties</SummaryLabel>
      </Summary>

      <Filters>
        <SearchWrapper>
          <FiSearch />
          <SearchInput
            type="text"
            placeholder="Search by title or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchWrapper>

        <Select value={approval} onChange={(e) => setApproval(e.target.value)}>
          <option value="">All Approval Status</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
        </Select>

        <Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Property Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="rented">Rented</option>
        </Select>
      </Filters>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {loading ? (
        <StateMessage>Loading your properties...</StateMessage>
      ) : properties.length === 0 ? (
        <EmptyState>
          <h3>No properties found</h3>
          <p>
            {search || approval || status
              ? "Try changing your search or filters."
              : "You haven't listed any properties yet."}
          </p>
          <AddButton to="/agent/add-property">
            <FiPlus />
            Add Your First Property
          </AddButton>
        </EmptyState>
      ) : (
        <>
          <PropertyGrid>
            {properties.map((property) => (
              <PropertyCard key={property._id}>
                <ImageWrapper>
                  <PropertyImage
                    src={property.images?.[0]?.url || property.images?.[0]}
                    alt={property.title}
                  />

                  <ApprovalBadge $approved={property.approved}>
                    {property.approved ? "Approved" : "Pending"}
                  </ApprovalBadge>
                </ImageWrapper>

                <CardBody>
                  <PropertyType>{property.propertyType}</PropertyType>

                  <PropertyTitle>{property.title}</PropertyTitle>

                  <Location>
                    <FiMapPin />
                    {getLocation(property.location)}
                  </Location>

                  <Price>
                    {property.currency || "AED"}{" "}
                    {Number(property.price).toLocaleString()}
                    <small> / {property.purpose}</small>
                  </Price>

                  <CardMeta>
                    <span>{property.status}</span>
                    <span>
                      <FiEye />
                      {property.views || 0} views
                    </span>
                  </CardMeta>

                  <CardActions>
                    <ActionLink to={`/agent/properties/${property._id}`}>
                      <FiEye />
                      View
                    </ActionLink>

                    <ActionLink to={`/agent/properties/${property._id}/edit`}>
                      <FiEdit2 />
                      Edit
                    </ActionLink>
                  </CardActions>
                </CardBody>
              </PropertyCard>
            ))}
          </PropertyGrid>

          {pagination.pages > 1 && (
            <Pagination>
              <PageButton
                disabled={pagination.page <= 1}
                onClick={() => fetchProperties(pagination.page - 1)}
              >
                <FiChevronLeft />
                Previous
              </PageButton>

              <PageInfo>
                Page {pagination.page} of {pagination.pages}
              </PageInfo>

              <PageButton
                disabled={pagination.page >= pagination.pages}
                onClick={() => fetchProperties(pagination.page + 1)}
              >
                Next
                <FiChevronRight />
              </PageButton>
            </Pagination>
          )}
        </>
      )}
    </Page>
  );
};

export default AgentProperties;

// STYLES

const Page = styled.div`
  width: 100%;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  color: #b89564;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
`;

const Heading = styled.h1`
  margin: 0;
  color: #173c32;
  font-size: 28px;
`;

const Description = styled.p`
  margin: 9px 0 0;
  color: #788179;
  font-size: 14px;
`;

const AddButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 18px;
  border-radius: 8px;
  background: #173c32;
  color: #fff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.2s;

  &:hover {
    background: #245646;
  }
`;

const Summary = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 25px;
  padding: 20px;
  border: 1px solid #e7eae5;
  border-radius: 10px;
  background: #fff;
`;

const SummaryNumber = styled.strong`
  color: #173c32;
  font-size: 26px;
`;

const SummaryLabel = styled.span`
  color: #788179;
  font-size: 13px;
`;

const Filters = styled.div`
  display: grid;
  grid-template-columns: minmax(200px, 1fr) 200px 200px;
  gap: 12px;
  margin-bottom: 25px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const SearchWrapper = styled.div`
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 13px;
  border: 1px solid #e2e7e1;
  border-radius: 8px;
  background: #fff;
  color: #929b93;

  svg {
    flex-shrink: 0;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  color: #173c32;
  font-size: 13px;
  background: transparent;
`;

const Select = styled.select`
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #e2e7e1;
  border-radius: 8px;
  background: #fff;
  color: #536057;
  font-size: 13px;
  outline-color: #b89564;
`;

const PropertyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

const PropertyCard = styled.article`
  overflow: hidden;
  border: 1px solid #e8ebe6;
  border-radius: 11px;
  background: #fff;
`;

const ImageWrapper = styled.div`
  position: relative;
  height: 190px;
  background: #e9ede8;
`;

const PropertyImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ApprovalBadge = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 10px;
  border-radius: 5px;
  background: ${({ $approved }) => ($approved ? "#e4f3e9" : "#fff1d9")};
  color: ${({ $approved }) => ($approved ? "#267345" : "#a36b16")};
  font-size: 11px;
  font-weight: 700;
`;

const CardBody = styled.div`
  padding: 17px;
`;

const PropertyType = styled.span`
  color: #b89564;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
`;

const PropertyTitle = styled.h3`
  margin: 9px 0;
  color: #173c32;
  font-size: 16px;
`;

const Location = styled.p`
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: #828c83;
  font-size: 12px;

  svg {
    flex-shrink: 0;
  }
`;

const Price = styled.p`
  margin: 17px 0;
  color: #173c32;
  font-size: 19px;
  font-weight: 700;

  small {
    color: #89928a;
    font-size: 11px;
    font-weight: 400;
  }
`;

const CardMeta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 0;
  border-top: 1px solid #edf0eb;
  color: #7c867e;
  font-size: 11px;
  text-transform: capitalize;

  span:last-child {
    display: flex;
    align-items: center;
    gap: 5px;
  }
`;

const CardActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 5px;
`;

const ActionLink = styled(Link)`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px;
  border: 1px solid #e3e8e1;
  border-radius: 7px;
  color: #173c32;
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;

  &:hover {
    border-color: #b89564;
    color: #a47c46;
  }
`;

const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;

  @media (max-width: 480px) {
    gap: 10px;
  }
`;

const PageButton = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid #e1e7df;
  border-radius: 7px;
  background: #fff;
  color: #173c32;
  font-size: 12px;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  color: #788179;
  font-size: 12px;
  white-space: nowrap;
`;

const StateMessage = styled.p`
  padding: 50px 15px;
  text-align: center;
  color: #788179;
`;

const ErrorMessage = styled.p`
  padding: 14px;
  border-radius: 8px;
  background: #fff0f0;
  color: #b83232;
  font-size: 13px;
`;

const EmptyState = styled.div`
  padding: 55px 20px;
  border: 1px dashed #dce3da;
  border-radius: 10px;
  background: #fff;
  text-align: center;

  h3 {
    margin: 0 0 8px;
    color: #173c32;
  }

  p {
    margin: 0 0 20px;
    color: #788179;
    font-size: 13px;
  }
`;
