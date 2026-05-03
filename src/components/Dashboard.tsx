import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Star, Receipt, MapPin } from 'lucide-react';

const API_BASE_URL = "https://uncle-joes-api-16192307652.us-central1.run.app";

interface Member {
  member_id?: number | string;
  id?: number | string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  home_store?: string | number;
}

interface OrderItem {
  item_name?: string;
  name?: string;
  size?: string;
  quantity?: number;
  price?: number;
  price_per_item?: number;
}

interface Order {
  order_id?: number | string;
  order_date?: string;
  location_name?: string;
  city?: string;
  state?: string;
  order_total?: number;
  total?: number;
  items?: OrderItem[];
  line_items?: OrderItem[];
}

export default function DashboardPage() {
  const navigate = useNavigate();

  const [member, setMember] = useState<Member | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [points, setPoints] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedMember = sessionStorage.getItem('member');

    if (!storedMember) {
      navigate('/login');
      return;
    }

    const parsedMember = JSON.parse(storedMember);
    setMember(parsedMember);

    const memberId = parsedMember.member_id ?? parsedMember.id;

    const fetchDashboard = async () => {
      try {
        const ordersResponse = await fetch(`${API_BASE_URL}/members/${memberId}/orders`);
        const ordersData = await ordersResponse.json();

        if (Array.isArray(ordersData)) {
          setOrders(ordersData);
        } else if (Array.isArray(ordersData.orders)) {
          setOrders(ordersData.orders);
        } else {
          setOrders([]);
        }

        const pointsResponse = await fetch(`${API_BASE_URL}/members/${memberId}/points`);
        const pointsData = await pointsResponse.json();

        setPoints(
          pointsData.points_balance ??
          pointsData.points ??
          pointsData.total_points ??
          0
        );
      } catch {
        setOrders([]);
        setPoints(0);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (!member) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900">Member Dashboard</h2>
        <p className="text-sm text-gray-500 mt-2">
          View your profile, Coffee Club points, and order history.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-10">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 coffee-accent-text" />
            <h3 className="font-bold text-gray-900">Member Profile</h3>
          </div>

          <p className="text-sm font-semibold text-gray-800">
            {member.first_name} {member.last_name}
          </p>
          <p className="text-sm text-gray-500">{member.email}</p>
          <p className="text-sm text-gray-500">{member.phone || 'Phone not available'}</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 coffee-accent-text" />
            <h3 className="font-bold text-gray-900">Home Store</h3>
          </div>

          <p className="text-sm text-gray-600">
            Home Store ID: <span className="font-bold">{member.home_store || 'Not listed'}</span>
          </p>
          <p className="text-xs text-gray-400 mt-2">
            This highlights the member&apos;s preferred Uncle Joe&apos;s location.
          </p>
        </div>

        <div className="bg-[#6F4E37] text-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5" />
            <h3 className="font-bold">Coffee Club Points</h3>
          </div>

          <p className="text-4xl font-extrabold">{points}</p>
          <p className="text-sm text-white/70 mt-2">
            1 point earned per whole dollar spent.
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Receipt className="w-5 h-5 coffee-accent-text" />
          <h3 className="text-xl font-bold text-gray-900">Order History</h3>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-5">
            {orders.map((order, index) => {
              const orderTotal = Number(order.order_total ?? order.total ?? 0);
              const earnedPoints = Math.floor(orderTotal);
              const lineItems = order.items ?? order.line_items ?? [];

              return (
                <div key={`${order.order_id ?? index}`} className="border border-gray-100 rounded-xl p-5">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <p className="font-bold text-gray-800">
                        Order #{order.order_id ?? index + 1}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.order_date || 'Date not available'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.location_name || `${order.city || ''} ${order.state || ''}`}
                      </p>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="font-bold text-gray-900">${orderTotal.toFixed(2)}</p>
                      <p className="text-sm coffee-accent-text font-semibold">
                        +{earnedPoints} points
                      </p>
                    </div>
                  </div>

                  {lineItems.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-xs font-bold uppercase text-gray-400 mb-3">
                        Line Items
                      </p>

                      <div className="space-y-2">
                        {lineItems.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex justify-between text-sm">
                            <span className="text-gray-700">
                              {item.item_name || item.name || 'Menu Item'} 
                              {' '}
                              ({item.size || 'Standard'}) x {item.quantity ?? 1}
                            </span>
                            <span className="font-semibold text-gray-900">
                              ${Number(item.price ?? item.price_per_item ?? 0).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-gray-500">No orders found for this member.</p>
        )}
      </div>
    </div>
  );
}