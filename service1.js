const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const service1Definition = protoLoader.loadSync(
    path.join(__dirname, 'protos/proto1.proto'),
    { keepCase: true, longs: String, enums: String }
)

const Service1Proto = grpc.loadPackageDefinition(service1Definition).Service1;
console.log(Service1Proto);

const server = new grpc.Server();

server.addService(Service1Proto.service, {
    GetMessage: (call, callback) => {
        const { first_name } = call.request;
        // Doing the processing here.
        callback(null, { res_message : "Hello Mr." + first_name });
    }
})

const PORT = 50051;
server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
    console.log(`Service 1 running on port ${PORT}`);
  });
  