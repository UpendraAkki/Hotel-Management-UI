import React, { useState, useEffect, useRef } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts'
import { motion, AnimatePresence, animate } from 'framer-motion'
import {
  LayoutDashboard,
  ShoppingBag,
  GraduationCap,
  Grid,
  Calendar,
  Menu,
  Search,
  Sun,
  Moon,
  Bell,
  Settings,
  MoreVertical,
  Clock,
  LogOut,
  Users,
  DollarSign,
  CalendarDays,
  Download,
  TrendingUp,
  Lock,
  ArrowRight,
  User,
  X,
  Check,
  ChevronDown,
  Filter,
  ChevronLeft,
  ChevronRight,
  Sliders,
  Truck,
  Package,
  AlertCircle,
  CheckCircle,
  Edit,
  Trash2,
  Plus,
  Image as ImageIcon,
} from 'lucide-react'

// --- MOCK DATASETS ---
const revenueDataSets = {
  Daily: Array.from({ length: 24 }, (_, i) => ({
    name: `${i}:00`,
    income: Math.floor(Math.random() * 500) + 100,
    expense: Math.floor(Math.random() * 300) + 50,
  })),
  Weekly: [
    { name: 'Mon', income: 4000, expense: 2400 },
    { name: 'Tue', income: 3000, expense: 1398 },
    { name: 'Wed', income: 2000, expense: 9800 },
    { name: 'Thu', income: 2780, expense: 3908 },
    { name: 'Fri', income: 1890, expense: 4800 },
    { name: 'Sat', income: 2390, expense: 3800 },
    { name: 'Sun', income: 3490, expense: 4300 },
  ],
  Monthly: [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Feb', income: 3000, expense: 1398 },
    { name: 'Mar', income: 5000, expense: 2800 },
    { name: 'Apr', income: 2780, expense: 3908 },
    { name: 'May', income: 1890, expense: 4800 },
    { name: 'Jun', income: 6390, expense: 3800 },
    { name: 'Jul', income: 8490, expense: 4300 },
    { name: 'Aug', income: 4490, expense: 4300 },
    { name: 'Sep', income: 6490, expense: 4300 },
    { name: 'Oct', income: 7490, expense: 4300 },
    { name: 'Nov', income: 5490, expense: 4300 },
    { name: 'Dec', income: 8490, expense: 4300 },
  ],
}

const salesTrendDataSets = {
  Daily: Array.from({ length: 7 }, (_, i) => ({
    name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    online: Math.floor(Math.random() * 50) + 10,
    instore: Math.floor(Math.random() * 30) + 5,
  })),
  Weekly: [
    { name: 'Week 1', online: 120, instore: 84 },
    { name: 'Week 2', online: 150, instore: 113 },
    { name: 'Week 3', online: 80, instore: 158 },
    { name: 'Week 4', online: 177, instore: 129 },
  ],
  Monthly: Array.from({ length: 12 }, (_, i) => ({
    name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    online: Math.floor(Math.random() * 500) + 100,
    instore: Math.floor(Math.random() * 300) + 50,
  })),
}

const orderStatusData = [
  { name: 'Delivered', value: 362, fill: '#1F2937' },
  { name: 'Processing', value: 105, fill: '#9CA3AF' },
  { name: 'Returns', value: 45, fill: '#E5E7EB' },
]

const statsData = {
  Daily: { revenue: 1240.5, orders: 24, pending: 4, customers: 12 },
  Weekly: { revenue: 12480.0, orders: 240, pending: 34, customers: 158 },
  Monthly: { revenue: 54200.75, orders: 1250, pending: 120, customers: 850 },
}

const productsData = [
  {
    name: 'Nike Air Jordan',
    id: '#SKU-001',
    price: '$120.00',
    sales: 342,
    stock: 'In Stock',
    category: 'Footwear',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80',
  },
  {
    name: 'Sony WH-1000XM4',
    id: '#SKU-002',
    price: '$348.00',
    sales: 120,
    stock: 'Low Stock',
    category: 'Electronics',
    img: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=100&q=80',
  },
  {
    name: 'Macbook Pro M2',
    id: '#SKU-003',
    price: '$1299.00',
    sales: 84,
    stock: 'In Stock',
    category: 'Computers',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=100&q=80',
  },
  {
    name: 'Leather Wallet',
    id: '#SKU-004',
    price: '$45.00',
    sales: 420,
    stock: 'Out of Stock',
    category: 'Accessories',
    img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=100&q=80',
  },
  {
    name: 'Smart Watch V2',
    id: '#SKU-005',
    price: '$199.00',
    sales: 215,
    stock: 'In Stock',
    category: 'Electronics',
    img: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=100&q=80',
  },
  {
    name: 'Running Shoes',
    id: '#SKU-006',
    price: '$89.00',
    sales: 156,
    stock: 'In Stock',
    category: 'Footwear',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80',
  },
]

// --- HELPER COMPONENTS ---
const AnimatedCounter = ({ value, prefix = '', suffix = '', decimals = 0 }) => {
  const nodeRef = useRef()

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return

    const controls = animate(0, value, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (latest) => {
        node.textContent =
          prefix + latest.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix
      },
    })

    return () => controls.stop()
  }, [value, prefix, suffix, decimals])

  return <span ref={nodeRef}>{prefix + '0' + suffix}</span>
}

// Custom Tooltip for Graphs
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-xs z-50">
        <p className="font-bold text-gray-800 dark:text-white mb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-gray-500 dark:text-gray-400 capitalize">{entry.name}:</span>
            <span className="font-bold text-gray-800 dark:text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }

  return null
}

// Custom Dropdown Component
const TimeRangeDropdown = ({ selected, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative z-30" ref={containerRef}>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-600 rounded-lg text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-transparent"
      >
        <CalendarDays size={14} className="text-gray-400" />
        {selected}
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-36 bg-white dark:bg-gray-800 shadow-xl rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-1 z-50"
          >
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-2.5 text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between ${
                  selected === option
                    ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/10'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {option}
                {selected === option && <Check size={12} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <motion.button
    whileHover={{ x: 4 }}
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 mb-1 ${
      active
        ? 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white font-semibold'
        : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
    }`}
  >
    <Icon size={18} className={active ? 'text-gray-900 dark:text-white' : 'text-gray-400'} />
    <span className="text-sm font-medium tracking-tight">{label}</span>
  </motion.button>
)

const StatCard = ({ title, value, subtext, icon: Icon, theme, delay }) => {
  const themes = {
    blue: { bg: 'bg-[#E3F5FF]', iconBg: 'bg-[#0090FF]', iconColor: 'text-white' },
    green: { bg: 'bg-[#E5FBF3]', iconBg: 'bg-[#05C168]', iconColor: 'text-white' },
    pink: { bg: 'bg-[#FCEAEA]', iconBg: 'bg-[#FF5B5B]', iconColor: 'text-white' },
    yellow: { bg: 'bg-[#FFF8E1]', iconBg: 'bg-[#FFC107]', iconColor: 'text-white' },
  }

  const t = themes[theme] || themes.blue
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))
  const isCurrency = value.includes('$')

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.4 }}
      className={`${t.bg} p-6 rounded-xl flex flex-col justify-between h-40 relative group transition-transform hover:-translate-y-1`}
    >
      <div className="flex justify-between items-start">
        <div className={`w-10 h-10 rounded-lg ${t.iconBg} ${t.iconColor} flex items-center justify-center shadow-sm`}>
          <Icon size={20} />
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors bg-white/50 rounded-full p-1 hover:bg-white">
          <MoreVertical size={16} />
        </button>
      </div>

      <div>
        <p className="text-gray-500 text-xs font-semibold mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800 tracking-tight">
          {isNaN(numericValue) ? value : <AnimatedCounter value={numericValue} prefix={isCurrency ? '$' : ''} />}
        </h3>
        <p className="text-[11px] text-gray-400 mt-1 font-medium">{subtext}</p>
      </div>
    </motion.div>
  )
}

// --- MODALS ---
const Overlay = ({ children, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    {children}
  </motion.div>
)

const SettingsModal = ({ isOpen, onClose, darkMode, setDarkMode }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <Overlay onClose={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">Settings</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Appearance</h4>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-yellow-500 shadow-sm'}`}
                    >
                      {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800 dark:text-white">Dark Mode</p>
                      <p className="text-xs text-gray-500">Adjust the theme</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={darkMode}
                      onChange={() => setDarkMode(!darkMode)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Notifications</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2">
                    <span className="text-sm text-gray-700 dark:text-gray-300">Email Alerts</span>
                    <div className="w-8 h-4 bg-blue-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2">
                    <span className="text-sm text-gray-700 dark:text-gray-300">Push Notifications</span>
                    <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded-full relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-bold hover:opacity-90 transition-opacity"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </Overlay>
      )}
    </AnimatePresence>
  )
}

const ProductSettingsModal = ({ product, isOpen, onClose }) => {
  if (!product) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <Overlay onClose={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">Edit Product</h3>
                <p className="text-xs text-gray-500">{product.id}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-xl bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Product Name</label>
                    <input
                      type="text"
                      defaultValue={product.name}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Category</label>
                    <input
                      type="text"
                      defaultValue={product.category}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                    <input
                      type="text"
                      defaultValue={product.price.replace('$', '')}
                      className="w-full pl-6 pr-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Stock Status</label>
                  <select
                    defaultValue={product.stock}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  >
                    <option>In Stock</option>
                    <option>Low Stock</option>
                    <option>Out of Stock</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 flex justify-between">
              <button className="px-4 py-2 text-red-500 text-xs font-bold hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex items-center gap-2">
                <Trash2 size={14} /> Delete Product
              </button>
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-gray-500 dark:text-gray-400 text-xs font-bold hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </Overlay>
      )}
    </AnimatePresence>
  )
}

// --- PAGES ---
const DashboardPage = ({ timeRange, setTimeRange }) => {
  const currentStats = statsData[timeRange] || statsData.Weekly

  return (
    <div className="space-y-6">
      {/* STATS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Orders Today"
          value={currentStats.orders.toString()}
          subtext="+24 new orders"
          icon={ShoppingBag}
          theme="blue"
          delay={0}
        />
        <StatCard
          title="Pending Shipments"
          value={currentStats.pending.toString()}
          subtext="Needs attention"
          icon={Truck}
          theme="green"
          delay={0.1}
        />
        <StatCard
          title="Active Customers"
          value={currentStats.customers.toString()}
          subtext="+12% from last week"
          icon={Users}
          theme="pink"
          delay={0.2}
        />
        <StatCard
          title="Total Revenue"
          value={`$${(currentStats.revenue * 50).toLocaleString()}`}
          subtext="Gross income"
          icon={DollarSign}
          theme="yellow"
          delay={0.3}
        />
      </div>

      {/* MIDDLE ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ORDER STATUS (PIE) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-between"
        >
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-4">Order Status</h3>

          <div className="flex items-center justify-center relative my-4">
            <div className="w-48 h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<CustomTooltip />} />
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {orderStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-bold text-gray-800 dark:text-white">
                  <AnimatedCounter value={512} />
                </span>
                <span className="text-xs text-gray-400 font-medium">Total Orders</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 ml-8">
              {orderStatusData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }}></div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-4">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              <AnimatedCounter value={86000} prefix="$" decimals={0} />
            </h2>
            <p className="text-xs text-gray-400 mt-1">Total Sales This Week</p>
          </div>
        </motion.div>

        {/* CAMPAIGN OVERVIEW (AREA CHART) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col"
        >
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-base font-bold text-gray-800 dark:text-white">Sales Overview</h3>
            <div className="flex gap-2 relative z-20">
              <TimeRangeDropdown selected={timeRange} onChange={setTimeRange} options={['Daily', 'Weekly', 'Monthly']} />
              <button className="p-1.5 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Download size={16} />
              </button>
            </div>
          </div>

          <div className="flex gap-16 mb-8 border-b border-gray-100 dark:border-gray-700 pb-8">
            <div>
              <p className="text-xs text-gray-400 mb-1">Online Sales</p>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                <AnimatedCounter value={currentStats.orders + 90} />
              </h2>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">In-Store Sales</p>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                <AnimatedCounter value={currentStats.orders / 2} decimals={0} />
              </h2>
            </div>
          </div>

          <div className="flex-1 min-h-[200px] relative">
            <div className="absolute right-0 top-0 text-right mb-4 z-10">
              <p className="text-sm font-bold text-gray-800 dark:text-white">Performance</p>
              <p className="text-xs text-green-500 font-medium">
                +12% <span className="text-gray-400">Compared to last week</span>
              </p>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrendDataSets[timeRange]}>
                <defs>
                  <linearGradient id="colorOnline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F2937" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#1F2937" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 10 }}
                  dy={10}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="online"
                  stroke="#1F2937"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorOnline)"
                  animationDuration={600}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800 dark:text-white">Wade Warren</h4>
                <p className="text-xs text-gray-400 mt-1">Purchased Nike Air Jordan</p>
              </div>
              <span className="ml-auto text-xs text-gray-400">16m</span>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                <Package size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800 dark:text-white">Esther Howard</h4>
                <p className="text-xs text-gray-400 mt-1">Restocked 50 Units of SKU-001</p>
              </div>
              <span className="ml-auto text-xs text-gray-400">24m</span>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400">
                <User size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800 dark:text-white">Leslie Alexander</h4>
                <p className="text-xs text-gray-400 mt-1">New Customer Registration</p>
              </div>
              <span className="ml-auto text-xs text-gray-400">32m</span>
            </div>
          </div>
          <button className="w-full text-center text-xs font-bold text-gray-800 dark:text-white mt-8 hover:underline flex items-center justify-center gap-1">
            View all <ArrowRight size={12} />
          </button>
        </motion.div>

        {/* Revenue Stat */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-visible z-10"
        >
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-base font-bold text-gray-800 dark:text-white">Revenue Trend</h3>
            <TimeRangeDropdown selected={timeRange} onChange={setTimeRange} options={['Daily', 'Weekly', 'Monthly']} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            <AnimatedCounter value={currentStats.revenue} prefix="$" decimals={2} />
          </h2>
          <p className="text-xs text-green-500 font-medium mb-8 flex items-center gap-1">
            <TrendingUp size={14} /> 16% <span className="text-gray-400">from last month</span>
          </p>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueDataSets[timeRange]} barSize={24}>
                <Bar dataKey="income" radius={[4, 4, 4, 4]} animationDuration={800}>
                  {revenueDataSets[timeRange].map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill="#1F2937"
                      className="hover:fill-blue-600 transition-colors duration-300 cursor-pointer"
                    />
                  ))}
                </Bar>
                <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 10 }}
                  dy={10}
                  interval={0}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Inventory Health */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-base font-bold text-gray-800 dark:text-white">Inventory Health</h3>
            <div className="flex gap-2 text-xs text-gray-400 font-medium">
              <span className={`transition-colors duration-200 ${timeRange === 'Daily' ? 'text-black dark:text-white font-bold scale-110' : ''}`}>
                D
              </span>
              <span className={`transition-colors duration-200 ${timeRange === 'Weekly' ? 'text-black dark:text-white font-bold scale-110' : ''}`}>
                W
              </span>
              <span className={`transition-colors duration-200 ${timeRange === 'Monthly' ? 'text-black dark:text-white font-bold scale-110' : ''}`}>
                M
              </span>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
            <AnimatedCounter value={2540} decimals={0} />
          </h2>
          <p className="text-xs text-gray-400 mb-8">Total Products</p>
          <div className="w-full h-8 flex rounded-md overflow-hidden mb-4 relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-[#05C168] h-full"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '18%' }}
              transition={{ duration: 1, delay: 0.7 }}
              className="bg-[#FF0000] h-full"
            />
          </div>
          <div className="flex justify-between items-center text-xs">
            <div>
              <p className="text-gray-500 mb-1">In Stock</p>
              <p className="font-bold text-gray-800 dark:text-white text-base">
                <AnimatedCounter value={2082} decimals={0} />
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 mb-1">Low Stock</p>
              <p className="font-bold text-gray-800 dark:text-white text-base">
                <AnimatedCounter value={458} decimals={0} />
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 text-[10px] text-gray-400">
            <Lock size={12} />
            Unlock AI inventory predictions
          </div>
        </motion.div>
      </div>

      {/* TOP SELLING PRODUCTS TABLE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-white dark:bg-[#1e293b] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-base font-bold text-gray-800 dark:text-white">Top Selling Products</h3>
          <button className="text-xs text-gray-500 hover:text-black dark:hover:text-white font-medium flex items-center gap-1 transition-colors">
            See All <ArrowRight size={12} />
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead className="text-xs text-gray-400 font-medium">
              <tr>
                <th className="pb-2 pl-2">Product Name</th>
                <th className="pb-2">Product ID</th>
                <th className="pb-2">Price</th>
                <th className="pb-2">Sales</th>
                <th className="pb-2 text-right pr-2">Stock Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {productsData.map((product, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  whileHover={{ scale: 1.01, backgroundColor: 'rgba(0,0,0,0.02)' }}
                  className="group bg-gray-50/50 dark:bg-gray-800/30 rounded-lg cursor-pointer"
                >
                  <td className="py-3 pl-4 font-bold text-gray-800 dark:text-white rounded-l-lg">{product.name}</td>
                  <td className="py-3 text-gray-500">{product.id}</td>
                  <td className="py-3 font-medium text-gray-800 dark:text-white">{product.price}</td>
                  <td className="py-3 text-gray-500">{product.sales}</td>
                  <td className="py-3 text-right pr-4 rounded-r-lg">
                    <span
                      className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                        product.stock === 'In Stock'
                          ? 'bg-green-100 text-green-700'
                          : product.stock === 'Low Stock'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

// --- UPDATED ORDERS PAGE (Renamed from Bookings) ---
const OrdersPage = () => {
  const [filter, setFilter] = useState('All')

  const orders = Array.from({ length: 10 }, (_, i) => ({
    id: `#ORD-00${i}`,
    customer: `Customer ${i + 1}`,
    product: 'Deluxe Widget',
    status: i % 3 === 0 ? 'Delivered' : i % 3 === 1 ? 'Processing' : 'Cancelled',
    amount: '$120.00',
    date: `Oct ${20 + i}, 2023`,
    img: i + 10,
  }))

  const filteredOrders = filter === 'All' ? orders : orders.filter((b) => b.status === filter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-[#1e293b] rounded-xl p-8 h-full shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">All Orders</h2>
          <p className="text-sm text-gray-400">Manage your store orders</p>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search order..."
              className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm outline-none border border-transparent focus:border-gray-200 dark:focus:border-gray-600 transition-colors"
            />
          </div>
          <button className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-sm font-bold hover:opacity-80 transition-opacity">
            + New Order
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-6 border-b border-gray-100 dark:border-gray-700 mb-6">
        {['All', 'Delivered', 'Processing', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`pb-3 text-sm font-medium transition-colors relative ${filter === tab ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {tab}
            {filter === tab && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400" />
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead className="text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 pb-2 font-medium">Order ID</th>
              <th className="px-4 pb-2 font-medium">Customer</th>
              <th className="px-4 pb-2 font-medium">Product</th>
              <th className="px-4 pb-2 font-medium">Status</th>
              <th className="px-4 pb-2 font-medium">Amount</th>
              <th className="px-4 pb-2 font-medium">Date</th>
              <th className="px-4 pb-2 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <AnimatePresence>
              {filteredOrders.map((order) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  whileHover={{ scale: 1.005, backgroundColor: 'rgba(0,0,0,0.02)' }}
                  className="bg-gray-50/50 dark:bg-gray-800/30 rounded-lg cursor-pointer group"
                >
                  <td className="p-4 font-bold text-blue-600 dark:text-blue-400 rounded-l-lg">{order.id}</td>
                  <td className="p-4 text-gray-800 dark:text-white flex items-center gap-3">
                    <img
                      src={`https://i.pravatar.cc/150?img=${order.img}`}
                      className="w-8 h-8 rounded-full shadow-sm"
                      alt="avatar"
                    />
                    {order.customer}
                  </td>
                  <td className="p-4 text-gray-600 dark:text-gray-300">{order.product}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${
                        order.status === 'Delivered'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : order.status === 'Processing'
                            ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
                      {order.status === 'Delivered' && <CheckCircle size={10} className="mr-1" />}
                      {order.status === 'Processing' && <Clock size={10} className="mr-1" />}
                      {order.status === 'Cancelled' && <AlertCircle size={10} className="mr-1" />}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-gray-800 dark:text-white">{order.amount}</td>
                  <td className="p-4 text-gray-500">{order.date}</td>
                  <td className="p-4 text-right rounded-r-lg">
                    <button className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-200 rounded-full transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs text-gray-400">Showing {filteredOrders.length} results</span>
        <div className="flex gap-2">
          <button className="p-2 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-50">
            <ChevronLeft size={16} />
          </button>
          <button className="p-2 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-500 hover:bg-gray-50">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

const ProductsPage = ({ onEdit }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="bg-white dark:bg-[#1e293b] rounded-xl p-8 h-full shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col"
  >
    <div className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Products</h2>
        <p className="text-sm text-gray-400">Manage your product inventory</p>
      </div>
      <button className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-sm font-bold hover:opacity-80 transition-opacity flex items-center gap-2">
        <Plus size={16} /> Add Product
      </button>
    </div>

    <div className="flex-1 overflow-x-auto">
      <table className="w-full text-left border-separate border-spacing-y-2">
        <thead className="text-gray-400 text-xs uppercase tracking-wider">
          <tr>
            <th className="px-4 pb-2 font-medium">Product Name</th>
            <th className="px-4 pb-2 font-medium">Category</th>
            <th className="px-4 pb-2 font-medium">Price</th>
            <th className="px-4 pb-2 font-medium">Stock</th>
            <th className="px-4 pb-2 font-medium">Sales</th>
            <th className="px-4 pb-2 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {productsData.map((product, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.005, backgroundColor: 'rgba(0,0,0,0.02)' }}
              onClick={() => onEdit(product)}
              className="bg-gray-50/50 dark:bg-gray-800/30 rounded-lg cursor-pointer group"
            >
              <td className="p-4 font-bold text-gray-800 dark:text-white flex items-center gap-3 rounded-l-lg">
                <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden flex-shrink-0">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                </div>
                {product.name}
              </td>
              <td className="p-4 text-gray-600 dark:text-gray-300">{product.category}</td>
              <td className="p-4 font-bold text-gray-800 dark:text-white">{product.price}</td>
              <td className="p-4">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                    product.stock === 'In Stock'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : product.stock === 'Low Stock'
                        ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {product.stock}
                </span>
              </td>
              <td className="p-4 text-gray-500">{product.sales}</td>
              <td className="p-4 text-right rounded-r-lg">
                <button
                  className="text-gray-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-full transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit(product)
                  }}
                >
                  <Edit size={16} />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
)

// --- MAIN LAYOUT ---
export default function EcommerceDashboard() {
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [timeRange, setTimeRange] = useState('Weekly')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div
      className={`flex h-screen bg-[#FDFDFD] dark:bg-[#0f172a] transition-colors duration-300 overflow-hidden font-['Plus_Jakarta_Sans']`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* MODALS */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <ProductSettingsModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* SIDEBAR */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-[260px] bg-white dark:bg-[#1e293b] border-r border-gray-100 dark:border-gray-700 flex flex-col justify-between z-40 fixed md:relative h-full py-6 px-4"
          >
            <div className="h-full overflow-y-auto no-scrollbar">
              <div className="mb-10 px-2 flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">S</div>
                <h1 className="text-lg font-bold text-gray-800 dark:text-white tracking-tight">Shadow Kit</h1>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="px-3 text-xs text-gray-400 font-bold mb-2 uppercase tracking-wider">Dashboards</p>
                  <SidebarItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                  <SidebarItem icon={ShoppingBag} label="Products" active={activeTab === 'Products'} onClick={() => setActiveTab('Products')} />

                  <div className="mt-6 mb-2">
                    <p className="px-3 text-xs text-gray-400 font-bold mb-2 uppercase tracking-wider">Operations</p>
                    <SidebarItem icon={Package} label="Orders" active={activeTab === 'Orders'} onClick={() => setActiveTab('Orders')} />
                    <SidebarItem icon={Users} label="Customers" active={false} onClick={() => {}} />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-black text-white rounded-xl mt-4">
              <h4 className="font-bold text-sm mb-1">Get Shadow Kit</h4>
              <p className="text-[10px] text-gray-400 mb-3">Unlock all features</p>
              <button className="w-full py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-gray-200 transition-colors">Upgrade</button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        {/* HEADER */}
        <header className="h-16 px-8 flex items-center justify-between z-30 sticky top-0 bg-white dark:bg-[#0f172a]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden md:block group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 flex items-center pointer-events-none">
                <Search size={16} />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm outline-none text-gray-700 dark:text-gray-200 w-64 transition-all duration-300 placeholder:text-gray-400 border-none focus:ring-1 focus:ring-gray-200 dark:focus:ring-gray-700"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold border border-gray-200 dark:border-gray-600 rounded px-1.5 py-0.5">
                ⌘ K
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0f172a]"></span>
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              <Settings size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white dark:ring-gray-700 cursor-pointer">
              <img src="https://i.pravatar.cc/150?img=68" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth bg-[#FDFDFD] dark:bg-[#0f172a]">
          <AnimatePresence mode="wait">
            {activeTab === 'Dashboard' && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <DashboardPage timeRange={timeRange} setTimeRange={setTimeRange} />
              </motion.div>
            )}

            {activeTab === 'Orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="h-full">
                <OrdersPage />
              </motion.div>
            )}
            {activeTab === 'Products' && (
              <motion.div key="products" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="h-full">
                <ProductsPage onEdit={setSelectedProduct} />
              </motion.div>
            )}

            {activeTab !== 'Dashboard' && activeTab !== 'Orders' && activeTab !== 'Products' && (
              <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center text-gray-400">
                Select "Dashboard", "Orders" or "Products" to view content.
              </motion.div>
            )}
          </AnimatePresence>

          <div className="h-6"></div>
        </div>
      </main>
    </div>
  )
}
