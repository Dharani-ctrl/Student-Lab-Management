import PropTypes from "prop-types";

const SummaryCard = ({ icon, text, number, color }) => {
  return (
    <div className="rounded flex bg-white">
      <div className={`text-3x1 flex justify-center items-center ${color} text-white px-4`}>{icon}</div>
      <div className="pl-4 py-0">
        <p className="text-lg font-semibold">{text}</p>
        <p className="text-xl font-bold">{number}</p>
      </div>
    </div>
  );
};


SummaryCard.propTypes = {
  icon: PropTypes.node.isRequired,  // Ensures 'icon' is a valid React element
  text: PropTypes.string.isRequired,  // Ensures 'text' is a string
  color:PropTypes.string.isRequired, // Ensure 'color'is a String
  number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired, // Allows both string and number
};

export default SummaryCard;
