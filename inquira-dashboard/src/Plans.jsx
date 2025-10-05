export default function Plans() {
  const plans = [
    {
      name: "Free",
      credits: 5,
      price: "$0/month",
      features: ["Limited reports", "Basic AI access", "Community support"],
      popular: false,
    },
    {
      name: "Pro",
      credits: 50,
      price: "$9.99/month",
      features: ["More reports", "Faster AI processing", "Email support"],
      popular: true,
    },
    {
      name: "Premium",
      credits: 200,
      price: "$29.99/month",
      features: ["Unlimited reports", "Priority AI", "Dedicated support"],
      popular: false,
    },
  ];

  return (
    <div>
      <h2>📦 Choose Your Plan</h2>
      <div className="plans-container">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card plan-card ${plan.popular ? "popular" : ""}`}
          >
            {plan.popular && <div className="badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <p>
              <b>{plan.credits} Credits</b>
            </p>
            <ul>
              {plan.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <button className="primary-btn">Upgrade</button>
          </div>
        ))}
      </div>
    </div>
  );
}
