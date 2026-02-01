// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DocumentRegistry
 * @dev Smart Contract để lưu trữ và xác thực tài liệu trên Blockchain
 * @notice Contract này lưu trữ hash và IPFS CID của tài liệu để xác thực tính toàn vẹn
 */
contract DocumentRegistry {
    
    // Struct định nghĩa cấu trúc thông tin tài liệu
    struct Document {
        string hash;           // Mã băm SHA-256 của tài liệu
        string ipfsCid;        // Content Identifier trên IPFS
        string fileName;       // Tên file gốc
        uint256 uploadTime;    // Thời gian upload (timestamp)
        address uploader;      // Địa chỉ ví người upload
    }
    
    // Mapping lưu trữ tài liệu theo hash (hash => Document)
    // Dùng để tra cứu nhanh thông tin tài liệu từ hash
    mapping(string => Document) public documents;
    
    // Mapping lưu danh sách tài liệu của từng user (address => Document[])
    // Dùng để lấy tất cả tài liệu mà một user đã upload
    mapping(address => Document[]) private userDocuments;
    
    // Event được emit khi có tài liệu mới được thêm vào
    event DocumentAdded(
        string indexed hash,
        string ipfsCid,
        string fileName,
        address indexed uploader,
        uint256 uploadTime
    );
    
    /**
     * @dev Thêm tài liệu mới vào registry
     * @param _hash Mã băm SHA-256 của tài liệu
     * @param _ipfsCid Content Identifier trên IPFS
     * @param _fileName Tên file gốc
     * @notice Hash phải là duy nhất, không được trùng lặp
     */
    function addDocument(
        string memory _hash,
        string memory _ipfsCid,
        string memory _fileName
    ) public {
        // Kiểm tra hash không được rỗng
        require(bytes(_hash).length > 0, "Hash khong duoc rong");
        require(bytes(_ipfsCid).length > 0, "IPFS CID khong duoc rong");
        require(bytes(_fileName).length > 0, "Ten file khong duoc rong");
        
        // Kiểm tra hash đã tồn tại chưa
        // Nếu uploader != address(0) nghĩa là document đã tồn tại
        require(
            documents[_hash].uploader == address(0),
            "Tai lieu voi hash nay da ton tai!"
        );
        
        // Tạo document mới
        Document memory newDoc = Document({
            hash: _hash,
            ipfsCid: _ipfsCid,
            fileName: _fileName,
            uploadTime: block.timestamp,
            uploader: msg.sender
        });
        
        // Lưu vào mapping documents
        documents[_hash] = newDoc;
        
        // Thêm vào danh sách tài liệu của user
        userDocuments[msg.sender].push(newDoc);
        
        // Emit event
        emit DocumentAdded(_hash, _ipfsCid, _fileName, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Xác thực tài liệu bằng hash
     * @param _hash Mã băm SHA-256 của tài liệu cần xác thực
     * @return fileName Tên file
     * @return ipfsCid IPFS CID
     * @return uploader Địa chỉ người upload
     * @return uploadTime Thời gian upload
     * @return exists True nếu tài liệu tồn tại, false nếu không
     */
    function verifyDocument(string memory _hash)
        public
        view
        returns (
            string memory fileName,
            string memory ipfsCid,
            address uploader,
            uint256 uploadTime,
            bool exists
        )
    {
        Document memory doc = documents[_hash];
        
        // Kiểm tra document có tồn tại không
        if (doc.uploader == address(0)) {
            // Document không tồn tại
            return ("", "", address(0), 0, false);
        }
        
        // Document tồn tại, trả về thông tin
        return (doc.fileName, doc.ipfsCid, doc.uploader, doc.uploadTime, true);
    }
    
    /**
     * @dev Lấy danh sách tất cả tài liệu của người gọi hàm
     * @return Array chứa tất cả documents của msg.sender
     */
    function getMyDocuments() public view returns (Document[] memory) {
        return userDocuments[msg.sender];
    }
    
    /**
     * @dev Lấy số lượng tài liệu của một user
     * @param _user Địa chỉ user cần kiểm tra
     * @return Số lượng tài liệu
     */
    function getUserDocumentCount(address _user) public view returns (uint256) {
        return userDocuments[_user].length;
    }
    
    /**
     * @dev Kiểm tra xem một hash có tồn tại trong hệ thống không
     * @param _hash Mã băm cần kiểm tra
     * @return True nếu tồn tại, false nếu không
     */
    function documentExists(string memory _hash) public view returns (bool) {
        return documents[_hash].uploader != address(0);
    }
}
