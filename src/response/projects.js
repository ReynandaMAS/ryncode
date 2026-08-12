const baseUrlImages = "https://ryncode.my.id/bucin/public/assets/";
const baseUrl = "https://ryncode.my.id/bucin/public/assets/";
const githubUrl = "https://github.com/ReynandaMAS";

const webProjects = [
  {
    image: `${baseUrlImages}/img/japantic.png`,
    title: "JapanTic.id - Event Wibu Purwokerto",
    description:
      "Aplikasi untuk mendapatkan informasi terkait event wibu yang di adakan di Purwokerto",
    stacks: [
      `${baseUrl}/icons/laravel.svg`,
      `${baseUrl}/icons/tailwind.svg`,
      `${baseUrl}/icons/firebase.svg`,
      `${baseUrl}/icons/api.svg`,
      `${baseUrl}/icons/mysql.svg`,
    ],
    repo: `${githubUrl}`,
    link: "https://japanticid.ryncode.my.id/",
  },
  {
    image: `${baseUrlImages}/img/topup.png`,
    title: "Topup - Aplikasi Topup Game Online",
    description:
      "Aplikasi untuk melakukan topup game online seperti Mobile Legends, Free Fire, PUBG, dll",
    stacks: [
      `${baseUrl}/icons/laravel.svg`,
      `${baseUrl}/icons/javascript.svg`,
      `${baseUrl}/icons/jquery.svg`,
      `${baseUrl}/icons/tailwind.svg`,
      `${baseUrl}/icons/mysql.svg`,
    ],
    repo: `${githubUrl}`,
    link: "https://dpmshop.ryncode.my.id/",
  },
  {
    image: `${baseUrlImages}/img/sistemdesa.png`,
    title: "Sistem Informasi Desa Paberasan Karangtengah",
    description:
      "Aplikasi untuk memanajemen data informasi desa paberasan karangtengah",
    stacks: [
      `${baseUrl}/icons/php.svg`,
      `${baseUrl}/icons/css.svg`,
      `${baseUrl}/icons/javascript.svg`,
      `${baseUrl}/icons/api.svg`,
      `${baseUrl}/icons/mysql.svg`,
    ],
    repo: `${githubUrl}`,
    link: "https://pemdespaberasan.my.id/",
  },
  {
    image: `${baseUrlImages}/img/suratdesa.png`,
    title: "Sistem Informasi Surat Desa DUKUHWARU",
    description:
      "Aplikasi untuk memanajemen data informasi surat desa dukuhwaru",
    stacks: [
      `${baseUrl}/icons/php.svg`,
      `${baseUrl}/icons/tailwind.svg`,
      `${baseUrl}/icons/javascript.svg`,
      `${baseUrl}/icons/api.svg`,
      `${baseUrl}/icons/mysql.svg`,
    ],
    repo: `${githubUrl}`,
    link: "https://surat.ryncode.my.id/index.php/home",
  },
  {
    image: `${baseUrlImages}/img/nusea.png`,
    title: "Nusea - Aplikasi Penjualan Ikan Online",
    description: "Aplikasi untuk melakukan penjualan ikan secara online",
    stacks: [
      `${baseUrl}/icons/laravel.svg`,
      `${baseUrl}/icons/css.svg`,
      `${baseUrl}/icons/javascript.svg`,
      `${baseUrl}/icons/jquery.svg`,
      `${baseUrl}/icons/api.svg`,
      `${baseUrl}/icons/mysql.svg`,
    ],
    repo: `${githubUrl}`,
    link: "https://nusea.ryncode.my.id/",
  },
  // {
  //   image: `${baseUrlImages}/`,
  //   title:
  //     "",
  //   description:
  //     "",
  //   stacks: [
  //     `${baseUrl}/icons/php.svg`,
  //     `${baseUrl}/icons/javascript.svg`,
  //     `${baseUrl}/icons/bootstrap.svg`,
  //     `${baseUrl}/icons/mysql.svg`,
  //   ],
  //   repo: `${githubUrl}/`,
  //   link: "",
  // },
];

const apiProjects = [
  // {
  //   image: `${baseUrlImages}/images/projects/project-4.png`,
  //   title: "Microservice App - User Account",
  //   description:
  //     "Backend Service untuk memberikan sebuah layanan API berupa Restful API atau gRPC pada service sistem pengelolaan user account seperti autentikasi dan manajemen data",
  //   stacks: [
  //     `${baseUrl}/icons/golang.svg`,
  //     `${baseUrl}/icons/postgresql.svg`,
  //     `https://res.cloudinary.com/daxz4cuqx/image/upload/v1711812293/assets/icons/gorm_j9gw6g.svg`,
  //     `${baseUrl}/icons/redis.svg`,
  //     `${baseUrl}/icons/docker.svg`,
  //     `${baseUrl}/icons/swagger.svg`,
  //   ],
  //   repo: `${githubUrl}/auth-users-api`,
  // },
  // {
  //   image: `${baseUrlImages}/images/projects/project-4.png`,
  //   title: "Air Polution Integration API",
  //   description:
  //     "Backend Service untuk memberikan sebuah layanan API pada sistem informasi kualitas udara berdasarkan daerah",
  //   stacks: [
  //     `${baseUrl}/icons/express.svg`,
  //     `${baseUrl}/icons/typescript.svg`,
  //     `${baseUrl}/icons/axios.svg`,
  //     `${baseUrl}/icons/redis.svg`,
  //   ],
  //   repo: `${githubUrl}/air-polution-cached`,
  // },
  // {
  //   image: `${baseUrlImages}/images/projects/project-4.png`,
  //   title: "REST API Booking book",
  //   description:
  //     "Backend Service untuk memberikan sebuah layanan API pada sistem peminjaman buku oleh peminjam kepada admin perpustakaan",
  //   stacks: [
  //     `${baseUrl}/icons/express.svg`,
  //     `${baseUrl}/icons/mysql.svg`,
  //     `${baseUrl}/icons/sequelize.svg`,
  //     `${baseUrl}/icons/jest.svg`,
  //     `${baseUrl}/icons/swagger.svg`,
  //   ],
  //   repo: `${githubUrl}/rest-api-book-test`,
  // },
  // {
  //   image: `${baseUrlImages}/images/projects/project-4.png`,
  //   title: "REST API Marketplace",
  //   description:
  //     "Backend Service untuk memberikan sebuah layanan API pada sistem marketplace atau jual beli produk antara pembeli dengan admin atau penjual",
  //   stacks: [
  //     `${baseUrl}/icons/express.svg`,
  //     `${baseUrl}/icons/mysql.svg`,
  //     `${baseUrl}/icons/sequelize.svg`,
  //     `${baseUrl}/icons/jest.svg`,
  //     `${baseUrl}/icons/swagger.svg`,
  //   ],
  //   repo: `${githubUrl}/marketplace-api`,
  // },
  // {
  //   image: `${baseUrlImages}/images/projects/project-4.png`,
  //   title: "REST API Ngekoss.id Application",
  //   description:
  //     "Backend Service untuk memberikan sebuah layanan API pada sistem penyewaan tempat kos di daerah indonesia",
  //   stacks: [
  //     `${baseUrl}/icons/express.svg`,
  //     `${baseUrl}/icons/mongodb.svg`,
  //     `${baseUrl}/icons/prisma.svg`,
  //     `${baseUrl}/icons/postman.svg`,
  //   ],
  //   repo: `${githubUrl}/ngekos-api-dev`,
  // },
  {
    image: `https://ryncode.my.id/bucin/stikergif/pusn.gif`,
    title: "Belum Ada Project",
    description:
      "Sabar ya, nanti pasti ada project baru yang akan di update disini",
    stacks: [
      // `${baseUrl}/icons/express.svg`,
      // `${baseUrl}/icons/mongodb.svg`,
      // `${baseUrl}/icons/prisma.svg`,
      // `${baseUrl}/icons/postman.svg`,
    ],
    repo: ``,
  },
];

export { webProjects, apiProjects };
