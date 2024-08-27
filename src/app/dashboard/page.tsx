const Dashboard = () => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>
          eCommerce Dashboard | TailAdmin - Tailwind CSS Admin Dashboard Template
        </title>
      </head>

      <body
        x-data="{ page: 'ecommerce', 'loaded': true, 'darkMode': true, 'stickyMenu': false, 'sidebarToggle': false, 'scrollTop': false }"
      >
        <div class="flex h-screen overflow-hidden">
          <include src="./partials/sidebar.html"></include>    
          <div
            class="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden"
          >
            <include src="./partials/header.html" />
          </div>
        </div>
      </body>
    </html>    
  );
};

export default Dashboard;
