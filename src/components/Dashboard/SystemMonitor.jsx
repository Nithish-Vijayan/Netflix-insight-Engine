function SystemMonitor() {

  const systems = [
    {
      name: "AI Core",
      value: 97
    },
    {
      name: "Data Engine",
      value: 91
    },
    {
      name: "Recommendation AI",
      value: 88
    },
    {
      name: "Neural Network",
      value: 95
    }
  ];

  return (

    <div className="monitor-container">

      {
        systems.map((item, index) => (

          <div
            key={index}
            className="monitor-row"
          >

            <div className="monitor-top">

              <span>
                {item.name}
              </span>

              <span>
                {item.value}%
              </span>

            </div>

            <div className="monitor-bar">

              <div
                className="monitor-fill"
                style={{
                  width: `${item.value}%`
                }}
              ></div>

            </div>

          </div>

        ))
      }

      <div className="system-status">

        🟢 ALL SYSTEMS OPERATIONAL

      </div>

    </div>

  );

}

export default SystemMonitor;