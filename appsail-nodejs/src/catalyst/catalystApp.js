import catalyst from 'zcatalyst-sdk-node';

/**
 * Getting the Catalyst App instance.
 * v2 requires 'req' to identify environment context.
 */
const getCatalystApp = (req) => {
    return catalyst.initialize(req);
};

// This fix resolves the "does not provide an export named 'default'" error
export default getCatalystApp; 