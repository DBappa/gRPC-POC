const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, 'protos/proto2.proto'),
  { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true }
);

const service2Proto = grpc.loadPackageDefinition(packageDefinition);

const server = new grpc.Server();

server.addService(service2Proto.Service2.service, {
  GetData: (call, callback) => {
    const { id } = call.request;
    callback(null, { data: `Data for ID: ${id}` });
  },
});

const PORT = 50052;
server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
  console.log(`Service 2 running on port ${PORT}`);
});
