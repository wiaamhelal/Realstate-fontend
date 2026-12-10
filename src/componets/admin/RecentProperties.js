import styled from "styled-components";
import { Link } from "react-router-dom";
import { FiHome, FiMapPin, FiArrowUpRight } from "react-icons/fi";

const Section = styled.section`
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  overflow: hidden;
`;
const PropertyTitleLink = styled(Link)`
  display: block;
  color: #173c32;
  font-size: 13px;
  font-weight: 600;
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-decoration: none;

  &:hover {
    color: #b89564;
  }
`;
const SectionHeader = styled.div`
  padding: 22px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  border-bottom: 1px solid #edf0ec;

  h2 {
    color: #173c32;
    font-size: 17px;
    margin: 0;
  }

  a {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #b89564;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;

  th {
    background: #fafbf9;
    color: #858b86;
    text-align: left;
    padding: 14px 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }

  td {
    padding: 15px 20px;
    border-top: 1px solid #f0f1ef;
    color: #525c55;
    font-size: 13px;
    white-space: nowrap;
  }

  tbody tr:hover {
    background: #fcfdfb;
  }
`;

const PropertyInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 230px;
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
    color: #173c32;
    font-size: 13px;
    font-weight: 600;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #929992;
    font-size: 11px;
    margin-top: 5px;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 9px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $approved }) => ($approved ? "#eaf5ee" : "#fff5e8")};
  color: ${({ $approved }) => ($approved ? "#39865b" : "#c28b35")};
`;

const Message = styled.div`
  padding: 35px 20px;
  text-align: center;
  color: #858b86;
  font-size: 14px;
`;

// const formatPrice = (price, currency) => {
//   const amount = Number(price || 0).toLocaleString("en-US");
//   return `${currency || "AED"} ${amount}`;
// };

const formatPrice = (price, currency = "AED") => {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "—";

  return `${currency} ${amount.toLocaleString("en-US")}`;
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

const RecentProperties = ({ properties, loading, error }) => {
  return (
    <Section>
      <SectionHeader>
        <h2>Recent Properties</h2>
        <Link to="/admin/properties">
          View All <FiArrowUpRight />
        </Link>
      </SectionHeader>

      {loading ? (
        <Message>Loading recent properties...</Message>
      ) : error ? (
        <Message>{error}</Message>
      ) : properties.length === 0 ? (
        <Message>No properties found yet.</Message>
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
                <th>Added</th>
              </tr>
            </thead>

            <tbody>
              {properties.map((property) => {
                const imageUrl = property.images?.[0]?.url;
                const city = property.location?.city || "Unknown";
                const area = property.location?.area;

                const isApproved = Boolean(property.approved);

                const statusLabel = isApproved
                  ? property.status || "Available"
                  : "Pending Approval";

                return (
                  <tr key={property._id}>
                    <td>
                      <PropertyInfo>
                        <PropertyImage>
                          {imageUrl ? (
                            // <img
                            //   src={imageUrl}
                            //   alt={property.title || "Property"}
                            // />
                            <img
                              src={imageUrl}
                              alt={property.title || "Property"}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <FiHome />
                          )}
                        </PropertyImage>

                        <PropertyText>
                          <PropertyTitleLink
                            to={`/admin/properties/${property._id}`}
                          >
                            {property.title || "Untitled Property"}
                          </PropertyTitleLink>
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
                      <StatusBadge $approved={isApproved}>
                        {statusLabel}
                      </StatusBadge>
                    </td>

                    <td>{formatDate(property.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </TableWrapper>
      )}
    </Section>
  );
};

export default RecentProperties;
