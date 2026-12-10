import styled from "styled-components";
import {
  FiHome,
  FiClock,
  FiCheckCircle,
  FiStar,
  FiUsers,
  FiEye,
} from "react-icons/fi";

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 35px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const StatCard = styled.div`
  background: #fff;
  border: 1px solid #eaece8;
  border-radius: 12px;
  padding: 22px;
  display: flex;
  align-items: center;
  gap: 17px;
  min-width: 0;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(23, 60, 50, 0.07);
  }
`;
const Skeleton = styled.div`
  width: 75px;
  height: 28px;
  border-radius: 5px;
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 50%, #eee 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;

  @keyframes loading {
    to {
      background-position: -200% 0;
    }
  }
`;
const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $background }) => $background};
  color: ${({ $color }) => $color};

  svg {
    font-size: 21px;
  }
`;

const StatInfo = styled.div`
  min-width: 0;

  p {
    color: #858b86;
    font-size: 12px;
    font-weight: 500;
    margin: 0 0 7px;
  }

  h3 {
    color: #173c32;
    font-size: 25px;
    font-weight: 700;
    margin: 0;
    overflow-wrap: anywhere;
  }
`;

const statsConfig = [
  {
    key: "totalProperties",
    label: "Total Properties",
    icon: FiHome,
    background: "#edf3ef",
    color: "#173c32",
  },
  {
    key: "pendingProperties",
    label: "Pending Approvals",
    icon: FiClock,
    background: "#fff5e8",
    color: "#c28b35",
  },
  {
    key: "approvedProperties",
    label: "Approved Properties",
    icon: FiCheckCircle,
    background: "#eaf5ee",
    color: "#39865b",
  },
  {
    key: "featuredProperties",
    label: "Featured Properties",
    icon: FiStar,
    background: "#f7f0e5",
    color: "#b89564",
  },
  {
    key: "totalUsers",
    label: "Total Users",
    icon: FiUsers,
    background: "#eef0fa",
    color: "#6876b8",
  },
  {
    key: "totalViews",
    label: "Total Views",
    icon: FiEye,
    background: "#f1edf8",
    color: "#8765a8",
  },
];

const StatsCards = ({ stats, loading }) => {
  const formatNumber = (value) => Number(value || 0).toLocaleString("en-US");

  return (
    <CardsGrid>
      {statsConfig.map((item) => {
        const Icon = item.icon;

        return (
          <StatCard
            key={item.key}
            aria-label={`${item.label}: ${
              loading ? "Loading" : formatNumber(stats?.[item.key])
            }`}
          >
            <IconWrapper $background={item.background} $color={item.color}>
              <Icon />
            </IconWrapper>

            <StatInfo>
              <p>{item.label}</p>
              {/* <h3>{loading ? "—" : formatNumber(stats?.[item.key])}</h3> */}
              <h3>{loading ? "—" : formatNumber(stats?.[item.key])}</h3>
            </StatInfo>
          </StatCard>
        );
      })}
    </CardsGrid>
  );
};

export default StatsCards;
